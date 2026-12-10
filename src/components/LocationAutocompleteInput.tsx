import { useEffect, useRef, useState, KeyboardEvent } from 'react';
import { MapPin, Navigation, LocateFixed, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { SelectedLocation } from '../types/location';
import { useAutocompleteSuggestions, PlaceSuggestion } from '../hooks/useAutocompleteSuggestions';

interface LocationAutocompleteInputProps {
  id: string;
  label: string;
  placeholder: string;
  iconType: 'pickup' | 'destination';
  textValue: string;
  selectedLocation: SelectedLocation | null;
  onTextChange: (value: string) => void;
  onLocationSelect: (location: SelectedLocation | null) => void;
  validationError?: string | null;
  allowCurrentLocation?: boolean;
}

interface PhotonReverseResponse {
  features?: Array<{
    properties?: Record<string, string | number | undefined>;
  }>;
}

function reverseAddress(properties: Record<string, string | number | undefined>): string {
  const parts = [
    properties.name,
    [properties.housenumber, properties.street].filter(Boolean).join(' '),
    properties.district,
    properties.city,
    properties.county,
    properties.state,
    properties.postcode,
    properties.country,
  ].filter((part): part is string | number => Boolean(part));
  return Array.from(new Set(parts.map(String))).join(', ');
}

export default function LocationAutocompleteInput({
  id,
  label,
  placeholder,
  iconType,
  textValue,
  selectedLocation,
  onTextChange,
  onLocationSelect,
  validationError,
  allowCurrentLocation = false,
}: LocationAutocompleteInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [isFetchingDetails, setIsFetchingDetails] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldSearch = isFocused && !selectedLocation && textValue.trim().length >= 2;
  const { suggestions, isLoading, error: autocompleteError, resetSession } =
    useAutocompleteSuggestions(textValue, shouldSearch);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectSuggestion = (suggestion: PlaceSuggestion) => {
    setIsFetchingDetails(true);
    setGeoError(null);
    const selected: SelectedLocation = {
      placeId: suggestion.id,
      formattedAddress: suggestion.formattedAddress,
      latitude: suggestion.latitude,
      longitude: suggestion.longitude,
    };
    onTextChange(suggestion.formattedAddress);
    onLocationSelect(selected);
    resetSession();
    setIsFocused(false);
    setHighlightedIndex(-1);
    setIsFetchingDetails(false);
  };

  const handleUseCurrentLocation = () => {
    setGeoError(null);
    if (!('geolocation' in navigator)) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        try {
          const params = new URLSearchParams({
            lat: String(latitude),
            lon: String(longitude),
            lang: 'en',
          });
          const response = await fetch('https://photon.komoot.io/reverse?' + params.toString(), {
            headers: { Accept: 'application/json' },
          });
          if (!response.ok) throw new Error('Reverse geocoding is temporarily unavailable.');
          const data = (await response.json()) as PhotonReverseResponse;
          const properties = data.features?.[0]?.properties;
          const address = properties ? reverseAddress(properties) : '';
          if (!address) throw new Error('No address was found for your current location.');
          const selected: SelectedLocation = {
            placeId: 'current-' + latitude.toFixed(5) + '-' + longitude.toFixed(5),
            formattedAddress: address,
            latitude,
            longitude,
          };
          onTextChange(address);
          onLocationSelect(selected);
          resetSession();
          setIsFocused(false);
        } catch (err) {
          setGeoError(err instanceof Error ? err.message : 'Unable to resolve your current location.');
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        setIsLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGeoError('Location permission was denied. Enable location access or search manually.');
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setGeoError('Your current location is unavailable. Please search manually.');
        } else if (err.code === err.TIMEOUT) {
          setGeoError('Location request timed out. Please try again.');
        } else {
          setGeoError('Unable to detect your location. Please enter your pickup address manually.');
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
    );
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && suggestions.length) {
      event.preventDefault();
      setHighlightedIndex((current) => (current < suggestions.length - 1 ? current + 1 : 0));
    } else if (event.key === 'ArrowUp' && suggestions.length) {
      event.preventDefault();
      setHighlightedIndex((current) => (current > 0 ? current - 1 : suggestions.length - 1));
    } else if (event.key === 'Enter' && highlightedIndex >= 0 && suggestions[highlightedIndex]) {
      event.preventDefault();
      selectSuggestion(suggestions[highlightedIndex]);
    } else if (event.key === 'Escape') {
      setIsFocused(false);
      setHighlightedIndex(-1);
    }
  };

  const handleClear = () => {
    onTextChange('');
    onLocationSelect(null);
    setGeoError(null);
    resetSession();
  };

  const showDropdown =
    isFocused &&
    !selectedLocation &&
    textValue.trim().length >= 2 &&
    (isLoading || suggestions.length > 0 || Boolean(autocompleteError));
  const displayError = geoError || validationError || autocompleteError;

  return (
    <div ref={containerRef} className="space-y-1.5 relative">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="block text-xs font-semibold text-[var(--navy)]">
          {label} *
        </label>
        {allowCurrentLocation && (
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={isLocating}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[var(--navy)] bg-[var(--wolet-yellow)] hover:bg-[var(--yellow-dark)] disabled:opacity-50 transition-colors min-h-[44px] sm:min-h-[36px] py-2 sm:py-1.5 px-3.5 rounded-full whitespace-nowrap cursor-pointer"
          >
            {isLocating ? (
              <Loader2 strokeWidth={1.75} className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : (
              <LocateFixed strokeWidth={1.75} className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{isLocating ? 'Locating...' : 'Use Current Location'}</span>
          </button>
        )}
      </div>

      <div className="relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
          {iconType === 'pickup' ? (
            <MapPin strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-blue)]" />
          ) : (
            <Navigation strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-blue)]" />
          )}
        </div>
        <input
          id={id}
          type="text"
          autoComplete="off"
          role="combobox"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          aria-controls={id + '-listbox'}
          placeholder={placeholder}
          value={textValue}
          onFocus={() => {
            setIsFocused(true);
            if (typeof window !== 'undefined' && window.innerWidth < 1024) {
              containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }}
          onChange={(event) => {
            onTextChange(event.target.value);
            if (selectedLocation) onLocationSelect(null);
            setGeoError(null);
            setIsFocused(true);
            setHighlightedIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          className={
            'w-full min-h-[48px] bg-white border rounded-[16px] pl-10 pr-20 sm:pr-16 py-2.5 text-base sm:text-sm text-[var(--navy)] placeholder:text-[var(--muted-light)]/70 focus:outline-none focus:ring-2 transition-shadow ' +
            (displayError
              ? 'border-rose-500 focus:ring-rose-200'
              : selectedLocation
                ? 'border-emerald-600 focus:ring-emerald-200'
                : 'border-[var(--line-light)] focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]')
          }
        />
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center space-x-1">
          {(isFetchingDetails || isLocating) && (
            <Loader2 strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-blue)] animate-spin" />
          )}
          {selectedLocation && !isFetchingDetails && !isLocating && (
            <CheckCircle2
              strokeWidth={1.75}
              className="w-4 h-4 text-emerald-600 shrink-0"
              aria-label="Valid location selected"
            />
          )}
          {textValue.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              aria-label={'Clear ' + label}
              className="min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] inline-flex items-center justify-center text-[var(--muted-light)] hover:text-[var(--navy)] rounded-full hover:bg-[var(--paper)] transition-colors cursor-pointer"
            >
              <X strokeWidth={1.75} className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {showDropdown && (
        <div
          id={id + '-listbox'}
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[var(--line-light)] rounded-[20px] shadow-[0_18px_40px_-18px_rgba(11,37,69,0.22)] z-40 max-h-56 sm:max-h-64 overflow-y-auto overscroll-contain divide-y divide-[var(--line-light)]"
        >
          {isLoading && (
            <div className="flex items-center space-x-2 px-4 py-3 text-xs text-[var(--muted-light)]">
              <Loader2 strokeWidth={1.75} className="w-4 h-4 animate-spin text-[var(--wolet-blue)]" />
              <span>Searching locations in Sri Lanka...</span>
            </div>
          )}
          {!isLoading && autocompleteError && (
            <div className="px-4 py-3 text-xs text-rose-600 flex items-center space-x-2">
              <AlertCircle strokeWidth={1.75} className="w-4 h-4 shrink-0" />
              <span>{autocompleteError}</span>
            </div>
          )}
          {!isLoading &&
            !autocompleteError &&
            suggestions.map((suggestion, index) => (
              <button
                key={suggestion.id}
                type="button"
                role="option"
                aria-selected={index === highlightedIndex}
                onMouseDown={(event) => {
                  event.preventDefault();
                  selectSuggestion(suggestion);
                }}
                className={
                  'w-full text-left px-3.5 sm:px-4 py-3 min-h-[48px] flex items-start space-x-3 transition-colors cursor-pointer ' +
                  (index === highlightedIndex
                    ? 'bg-[var(--wolet-yellow)]/25'
                    : 'hover:bg-[var(--paper)]')
                }
              >
                <MapPin
                  strokeWidth={1.75}
                  className="w-4 h-4 text-[var(--wolet-blue)] shrink-0 mt-0.5"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[var(--navy)] truncate">
                    {suggestion.mainText}
                  </p>
                  <p className="text-xs text-[var(--muted-light)] truncate">
                    {suggestion.secondaryText}
                  </p>
                </div>
              </button>
            ))}
        </div>
      )}

      {displayError && (
        <p className="text-xs text-rose-600 flex items-center space-x-1.5 pt-0.5" role="alert">
          <AlertCircle strokeWidth={1.75} className="w-3.5 h-3.5 shrink-0" />
          <span>{displayError}</span>
        </p>
      )}
    </div>
  );
}
