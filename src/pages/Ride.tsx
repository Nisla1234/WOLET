import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Shield,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
} from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Reveal, SafeImage } from '../components/MotionPrimitives';
import LocationAutocompleteInput from '../components/LocationAutocompleteInput';
import RideMapPreview from '../components/RideMapPreview';
import { SelectedLocation } from '../types/location';
// REPLACE WITH REAL WOLET PHOTO
import sedanCarImg from '../assets/images/colombo_sedan_car_1796928486242.jpg';
// REPLACE WITH REAL WOLET PHOTO
import tukStreetImg from '../assets/images/colombo_tuktuk_street_1796928485898.jpg';
// REPLACE WITH REAL WOLET PHOTO
import bikeRidesImg from '../assets/images/bike-rides.png';

function areLocationsSame(a: SelectedLocation | null, b: SelectedLocation | null): boolean {
  if (!a || !b) return false;
  if (a.placeId && b.placeId && a.placeId === b.placeId) return true;
  const latDiff = Math.abs(a.latitude - b.latitude);
  const lngDiff = Math.abs(a.longitude - b.longitude);
  return latDiff < 0.0001 && lngDiff < 0.0001;
}

const VALID_CATEGORIES = new Set(['sedan', 'tuktuk', 'bike']);

export default function Ride() {
  usePageMetadata({
    title: 'Plan a Ride – WOLET Route Planner & Vehicle Options',
    description:
      'Search verified Sri Lankan pickup and destination locations, preview driving routes on an interactive map, and prepare a ride enquiry with WOLET.',
  });

  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');

  const [pickupText, setPickupText] = useState('');
  const [pickupLocation, setPickupLocation] = useState<SelectedLocation | null>(null);

  const [destinationText, setDestinationText] = useState('');
  const [destinationLocation, setDestinationLocation] = useState<SelectedLocation | null>(null);

  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory && VALID_CATEGORIES.has(initialCategory) ? initialCategory : 'sedan'
  );
  const [passengerName, setPassengerName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (initialCategory && VALID_CATEGORIES.has(initialCategory)) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const categories = [
    {
      id: 'sedan',
      num: '01',
      name: 'Passenger Rides',
      desc: 'Travel comfortably across Sri Lanka with verified driver-partners.',
      capacity: 'Up to 4 passengers',
      image: sedanCarImg,
    },
    {
      id: 'tuktuk',
      num: '02',
      name: 'Tuk Tuk Rides',
      desc: 'Convenient local three-wheeler rides for busy city streets.',
      capacity: 'Up to 3 passengers',
      image: tukStreetImg,
    },
    {
      id: 'bike',
      num: '03',
      name: 'Bike Rides',
      desc: 'Quick solo travel option to move through peak-hour traffic.',
      capacity: '1 passenger',
      image: bikeRidesImg,
    },
  ];

  const faqs = [
    {
      q: 'How do I plan a ride enquiry with WOLET?',
      a: 'Search and select your pickup location (or use your current location), choose your destination from Sri Lanka address suggestions, pick a ride category, and submit your enquiry.',
    },
    {
      q: 'Which locations in Sri Lanka can I search?',
      a: 'You can search addresses, streets, airports, hotels, shopping centres, hospitals, and landmarks across Sri Lanka.',
    },
    {
      q: 'What vehicle categories are available?',
      a: 'WOLET presents Passenger Rides (cars), Tuk Tuk Rides (three-wheelers), and Bike Rides (motorcycles).',
    },
    {
      q: 'Does submitting this form confirm a live ride booking?',
      a: 'No. This interface records a structured ride enquiry with your selected pickup and destination coordinates.',
    },
  ];

  const validation = useMemo(() => {
    let pickupError: string | null = null;
    let destinationError: string | null = null;
    let identicalError: string | null = null;
    let nameError: string | null = null;
    let phoneError: string | null = null;

    if (!pickupText.trim()) {
      pickupError = 'Please enter a pickup location.';
    } else if (!pickupLocation) {
      pickupError = 'Please select a valid pickup suggestion.';
    }

    if (!destinationText.trim()) {
      destinationError = 'Please enter a destination.';
    } else if (!destinationLocation) {
      destinationError = 'Please select a valid destination.';
    }

    if (pickupLocation && destinationLocation && areLocationsSame(pickupLocation, destinationLocation)) {
      identicalError = 'Pickup and destination must be different.';
    }

    if (!passengerName.trim()) {
      nameError = 'Please enter your name.';
    }

    const cleanedPhone = phone.replace(/[\s()-]/g, '');
    if (!phone.trim()) {
      phoneError = 'Please enter a contact phone number.';
    } else if (!/^\+?\d{9,15}$/.test(cleanedPhone)) {
      phoneError = 'Enter a valid Sri Lankan or international phone number.';
    }

    const locationsValid = Boolean(
      pickupLocation &&
        destinationLocation &&
        !areLocationsSame(pickupLocation, destinationLocation)
    );

    return {
      pickupError,
      destinationError,
      identicalError,
      nameError,
      phoneError,
      locationsValid,
    };
  }, [pickupText, pickupLocation, destinationText, destinationLocation, passengerName, phone]);

  const canContinue =
    validation.locationsValid &&
    !validation.nameError &&
    !validation.phoneError;

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    if (!canContinue) {
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setAttemptedSubmit(false);
    setPickupText('');
    setPickupLocation(null);
    setDestinationText('');
    setDestinationLocation(null);
    setPassengerName('');
    setPhone('');
    setNote('');
  };

  const selectedCategoryLabel =
    categories.find((c) => c.id === selectedCategory)?.name || selectedCategory;

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      {/* Page Hero (--wolet-blue) */}
      <section className="bg-[var(--wolet-blue)] text-white py-14 sm:py-20 lg:py-24">
        <div className="wolet-container">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Interactive Route Planner
            </p>
            <h1 className="wolet-page-h1 text-white">
              Plan your <span className="text-[var(--wolet-yellow)]">WOLET ride.</span>
            </h1>
            <p className="text-sm sm:text-lg text-[var(--muted-blue)] max-w-2xl leading-relaxed">
              Search verified Sri Lankan pickup and destination locations, preview your driving route, and choose the right vehicle category.
            </p>
          </div>
        </div>
      </section>

      {/* Route Planner & Interactive Map (--paper) */}
      <section className="wolet-section-pad bg-[var(--paper)]">
        <div className="wolet-container space-y-16 lg:space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Planner Form */}
            <div className="lg:col-span-5 bg-white border border-[var(--line-light)] rounded-[20px] p-6 sm:p-8 overflow-visible">
              <div className="space-y-1.5 mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                  01 / Route Details
                </p>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--navy)]">
                  Prepare ride enquiry
                </h2>
                <p className="text-xs sm:text-sm text-[var(--muted-light)]">
                  Select verified Sri Lankan pickup and destination addresses below.
                </p>
              </div>

              {submitted && pickupLocation && destinationLocation ? (
                <div className="bg-[var(--paper)] border border-[var(--line-light)] p-6 rounded-[20px] space-y-5">
                  <div className="text-center space-y-2">
                    <CheckCircle2 strokeWidth={1.75} className="w-10 h-10 text-emerald-700 mx-auto" />
                    <h3 className="font-display font-extrabold text-[var(--navy)] text-lg">
                      Route enquiry prepared
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--muted-light)] leading-relaxed">
                      Thank you, <strong className="text-[var(--navy)]">{passengerName}</strong>. Your route enquiry has been validated with exact coordinates.
                    </p>
                  </div>

                  <div className="bg-white rounded-[16px] p-4 border border-[var(--line-light)] space-y-3 text-xs sm:text-sm text-[var(--navy)]">
                    <div>
                      <span className="font-semibold text-[var(--muted-light)] block text-xs">
                        Pickup Location
                      </span>
                      <span>{pickupLocation.formattedAddress}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[var(--muted-light)] block text-xs">
                        Destination
                      </span>
                      <span>{destinationLocation.formattedAddress}</span>
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-[var(--line-light)] text-xs">
                      <span className="text-[var(--muted-light)]">Selected Category</span>
                      <span className="font-bold text-[var(--navy)]">{selectedCategoryLabel}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full min-h-[48px] bg-[var(--wolet-blue)] hover:bg-[var(--blue-dark)] text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors cursor-pointer"
                  >
                    Plan another route
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquiry} className="space-y-4" noValidate>
                  <LocationAutocompleteInput
                    id="pickup-location"
                    label="Pickup Location"
                    placeholder="Search Colombo, airport, hotel, or landmark"
                    iconType="pickup"
                    textValue={pickupText}
                    selectedLocation={pickupLocation}
                    onTextChange={(val) => {
                      setPickupText(val);
                      if (attemptedSubmit) setAttemptedSubmit(false);
                    }}
                    onLocationSelect={(loc) => setPickupLocation(loc)}
                    validationError={attemptedSubmit ? validation.pickupError : null}
                    allowCurrentLocation={true}
                  />

                  <LocationAutocompleteInput
                    id="destination-location"
                    label="Destination"
                    placeholder="Search destination in Sri Lanka"
                    iconType="destination"
                    textValue={destinationText}
                    selectedLocation={destinationLocation}
                    onTextChange={(val) => {
                      setDestinationText(val);
                      if (attemptedSubmit) setAttemptedSubmit(false);
                    }}
                    onLocationSelect={(loc) => setDestinationLocation(loc)}
                    validationError={
                      validation.identicalError ||
                      (attemptedSubmit ? validation.destinationError : null)
                    }
                    allowCurrentLocation={false}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="passenger-name"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        Passenger Name *
                      </label>
                      <input
                        id="passenger-name"
                        type="text"
                        required
                        placeholder="Your Name"
                        value={passengerName}
                        onChange={(e) => setPassengerName(e.target.value)}
                        className={`w-full min-h-[48px] bg-white border rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 ${
                          attemptedSubmit && validation.nameError
                            ? 'border-rose-500 focus:ring-rose-200'
                            : 'border-[var(--line-light)] focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]'
                        }`}
                      />
                      {attemptedSubmit && validation.nameError && (
                        <p className="text-xs text-rose-600" role="alert">
                          {validation.nameError}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="passenger-phone"
                        className="block text-xs font-semibold text-[var(--navy)]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="passenger-phone"
                        type="tel"
                        required
                        placeholder="+94 77 123 4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`w-full min-h-[48px] bg-white border rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] tabular-nums focus:outline-none focus:ring-2 ${
                          attemptedSubmit && validation.phoneError
                            ? 'border-rose-500 focus:ring-rose-200'
                            : 'border-[var(--line-light)] focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]'
                        }`}
                      />
                      {attemptedSubmit && validation.phoneError && (
                        <p className="text-xs text-rose-600" role="alert">
                          {validation.phoneError}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ride-category"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Ride Category
                    </label>
                    <select
                      id="ride-category"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full min-h-[48px] bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    >
                      <option value="sedan">Passenger Rides (Car / Sedan)</option>
                      <option value="tuktuk">Tuk Tuk Rides (Three-Wheeler)</option>
                      <option value="bike">Bike Rides (Motorcycle)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ride-notes"
                      className="block text-xs font-semibold text-[var(--navy)]"
                    >
                      Notes / Special Requests
                    </label>
                    <textarea
                      id="ride-notes"
                      rows={2}
                      placeholder="Luggage or accessibility notes..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full bg-white border border-[var(--line-light)] rounded-[16px] px-4 py-2.5 text-base sm:text-sm text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--wolet-yellow)] focus:border-[var(--wolet-blue)]"
                    />
                  </div>

                  {!validation.locationsValid &&
                    (pickupText.trim().length > 0 || destinationText.trim().length > 0) && (
                      <p className="text-xs text-[var(--muted-light)] flex items-center gap-1.5">
                        <MapPin strokeWidth={1.75} className="w-3.5 h-3.5 text-[var(--wolet-blue)] shrink-0" />
                        <span>
                          {validation.identicalError ||
                            'Select valid pickup and destination suggestions from the list to continue.'}
                        </span>
                      </p>
                    )}

                  <button
                    type="submit"
                    className={`group relative overflow-hidden w-full min-h-[48px] flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-full transition-colors text-sm cursor-pointer ${
                      canContinue
                        ? 'bg-[var(--wolet-yellow)] hover:bg-[var(--yellow-dark)] text-[var(--navy)]'
                        : 'bg-[var(--wolet-blue)] hover:bg-[var(--blue-dark)] text-white'
                    }`}
                  >
                    <span>Prepare Route Enquiry</span>
                    <ArrowRight
                      strokeWidth={1.75}
                      className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </form>
              )}
            </div>

            {/* Right: Interactive Map Preview + Safety */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-[20px] border border-[var(--line-light)] p-4 sm:p-6">
                <RideMapPreview pickup={pickupLocation} destination={destinationLocation} />
              </div>

              <div className="bg-[var(--wolet-blue)] text-white p-6 sm:p-7 rounded-[20px] flex items-start gap-4">
                <div className="w-11 h-11 rounded-[14px] bg-[var(--wolet-yellow)] text-[var(--navy)] flex items-center justify-center shrink-0">
                  <Shield strokeWidth={1.75} className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-base sm:text-lg text-white">
                    The WOLET Safety Standard
                  </h3>
                  <p className="text-[var(--muted-blue)] text-xs sm:text-sm leading-relaxed">
                    Passenger and driver-partner safety guide our verification checks, trip guidelines, and Colombo support operations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Vehicle Options */}
          <Reveal>
            <div className="space-y-8 pt-12 border-t border-[var(--line-light)]">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                  02 / Vehicle Selection
                </p>
                <h2 className="wolet-section-h2 text-[var(--navy)]">
                  Choose the right ride for your trip.
                </h2>
                <p className="text-[var(--muted-light)] text-sm sm:text-base">
                  Select a WOLET ride category below to sync it directly with your route planner.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      aria-pressed={isSelected}
                      className={`group text-left cursor-pointer rounded-[20px] border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between focus:outline-none ${
                        isSelected
                          ? 'border-[var(--wolet-blue)] bg-white ring-2 ring-[var(--wolet-yellow)]'
                          : 'border-[var(--line-light)] bg-white hover:border-[var(--wolet-blue)]'
                      }`}
                    >
                      <div className="w-full space-y-4">
                        <div className="aspect-[16/10] rounded-[16px] overflow-hidden bg-[var(--wolet-blue)]">
                          {/* REPLACE WITH REAL WOLET PHOTO */}
                          <SafeImage
                            src={cat.image}
                            alt={cat.name}
                            width={640}
                            height={400}
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            fallbackTitle={cat.name}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold text-[var(--muted-light)] tabular-nums">
                            {cat.num} · {cat.capacity}
                          </p>
                          <h3 className="font-display font-extrabold text-[var(--navy)] text-lg">
                            {cat.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--muted-light)] leading-relaxed">
                            {cat.desc}
                          </p>
                        </div>
                      </div>
                      <div className="w-full pt-4 mt-4 border-t border-[var(--line-light)] flex items-center justify-between text-xs sm:text-sm font-semibold">
                        <span className="text-[var(--navy)]">
                          {isSelected ? 'Active Selection' : 'Select Category'}
                        </span>
                        <span
                          className={`px-3.5 py-1 rounded-full text-xs font-bold ${
                            isSelected
                              ? 'bg-[var(--wolet-yellow)] text-[var(--navy)]'
                              : 'bg-[var(--paper)] text-[var(--wolet-blue)]'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Choose'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Passenger FAQs (--wolet-blue) */}
      <section className="wolet-section-pad bg-[var(--wolet-blue)] text-white">
        <div className="wolet-container max-w-4xl space-y-8">
          <div className="text-center space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Passenger Support
            </p>
            <h2 className="wolet-section-h2 text-white">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[var(--blue-dark)] rounded-[20px] border border-[var(--line-blue)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-white hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp strokeWidth={1.75} className="w-5 h-5 text-[var(--wolet-yellow)] shrink-0" />
                    ) : (
                      <ChevronDown strokeWidth={1.75} className="w-5 h-5 text-[var(--muted-blue)] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[var(--muted-blue)] leading-relaxed border-t border-[var(--line-blue)] pt-3.5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
