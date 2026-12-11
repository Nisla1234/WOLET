import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  buildWhatsAppLink,
  OPERATING_LOCATIONS,
  PASSENGERS_CONTENT,
  SITE_CONFIG,
  VEHICLE_CATEGORIES,
} from '../data/site.js';
import { usePageSeo } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import PassengerCityMap from '../components/PassengerCityMap';
import Placeholder from '../components/Placeholder';
import FadeInSection from '../components/FadeInSection';
import CtaBand from '../components/CtaBand';

export default function PassengersPage() {
  usePageSeo('/passengers');

  const [selectedCityId, setSelectedCityId] = useState('colombo');
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [pickupTiming, setPickupTiming] = useState<'Pickup now' | 'Schedule for later'>('Pickup now');
  const [scheduledTime, setScheduledTime] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [activePinTarget, setActivePinTarget] = useState<'pickup' | 'dropoff'>('pickup');
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLE_CATEGORIES[0].name);

  const activeCity =
    OPERATING_LOCATIONS.find((c) => c.id === selectedCityId) || OPERATING_LOCATIONS[0];

  const handleCityChange = (cityId: string) => {
    setSelectedCityId(cityId);
    setPickupLocation('');
    setDropoffLocation('');
    setCityPickerOpen(false);
  };

  const handleMapSelect = (landmarkName: string) => {
    if (activePinTarget === 'pickup') {
      setPickupLocation(landmarkName);
      setActivePinTarget('dropoff');
    } else {
      setDropoffLocation(landmarkName);
    }
  };

  const handleSwapLocations = () => {
    setPickupLocation(dropoffLocation);
    setDropoffLocation(pickupLocation);
  };

  const timingText =
    pickupTiming === 'Pickup now'
      ? 'Pickup now'
      : scheduledTime
      ? `Scheduled: ${scheduledTime}`
      : 'Schedule for later';

  const whatsappTripMessage = [
    `Hello WOLET, I would like to enquire about a journey.`,
    `City: ${activeCity.cityCode}`,
    `Timing: ${timingText}`,
    `Vehicle: ${selectedVehicle}`,
    `Pickup location: ${pickupLocation || 'Not specified'}`,
    `Dropoff location: ${dropoffLocation || 'Not specified'}`,
  ].join('\n');

  return (
    <>
      <PageBanner
        title={PASSENGERS_CONTENT.heading}
        subtitle={PASSENGERS_CONTENT.intro}
      />

      {/* Interactive Passenger Route Planner + Map */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Go anywhere planner */}
            <div className="lg:col-span-5 rounded-[16px] bg-[#F7F6F2] border border-[#D6E4F5] p-6 sm:p-7 space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                {/* City Header: Colombo, LK + Change city */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D6E4F5]">
                  <span className="font-display font-semibold text-base text-[#0B2545]">
                    {activeCity.cityCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCityPickerOpen((prev) => !prev)}
                    className="text-xs font-semibold text-[#0152A7] hover:text-[#013D7D] underline cursor-pointer"
                  >
                    Change city
                  </button>
                </div>

                {cityPickerOpen && (
                  <div className="grid grid-cols-3 gap-2">
                    {OPERATING_LOCATIONS.map((city) => (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => handleCityChange(city.id)}
                        className={`px-3 py-2 rounded-[10px] text-xs font-semibold border transition-colors cursor-pointer ${
                          city.id === selectedCityId
                            ? 'bg-[#0152A7] text-white border-[#0152A7]'
                            : 'bg-white text-[#0B2545] border-[#D6E4F5] hover:border-[#0152A7]'
                        }`}
                      >
                        {city.cityCode}
                      </button>
                    ))}
                  </div>
                )}

                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0B2545]">
                  Go anywhere
                </h2>

                {/* Pickup now selector */}
                <div className="space-y-2">
                  <div className="inline-flex p-1 rounded-[10px] bg-white border border-[#D6E4F5]">
                    <button
                      type="button"
                      onClick={() => setPickupTiming('Pickup now')}
                      className={`px-3.5 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                        pickupTiming === 'Pickup now'
                          ? 'bg-[#0152A7] text-white'
                          : 'text-[#0B2545]'
                      }`}
                    >
                      Pickup now
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickupTiming('Schedule for later')}
                      className={`px-3.5 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                        pickupTiming === 'Schedule for later'
                          ? 'bg-[#0152A7] text-white'
                          : 'text-[#0B2545]'
                      }`}
                    >
                      Schedule for later
                    </button>
                  </div>

                  {pickupTiming === 'Schedule for later' && (
                    <input
                      type="datetime-local"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      aria-label="Preferred pickup date and time"
                      className="w-full px-3.5 py-2.5 text-sm rounded-[12px] border border-[#D6E4F5] bg-white text-[#0B2545] focus:outline-none focus:border-[#0152A7]"
                    />
                  )}
                </div>

                {/* Pickup & Dropoff Location Inputs */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="passenger-pickup"
                        className="text-xs font-semibold text-[#0B2545]"
                      >
                        Pickup location
                      </label>
                      <button
                        type="button"
                        onClick={() => setActivePinTarget('pickup')}
                        className={`text-[11px] font-semibold cursor-pointer ${
                          activePinTarget === 'pickup' ? 'text-[#0152A7] underline' : 'text-[#0B2545]/65'
                        }`}
                      >
                        Pick on map
                      </button>
                    </div>
                    <input
                      id="passenger-pickup"
                      type="text"
                      placeholder={`Enter pickup in ${activeCity.name}`}
                      value={pickupLocation}
                      onFocus={() => setActivePinTarget('pickup')}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-[12px] border border-[#D6E4F5] bg-white text-[#0B2545] focus:outline-none focus:border-[#0152A7]"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleSwapLocations}
                      className="text-xs font-semibold text-[#0152A7] hover:text-[#013D7D] cursor-pointer"
                    >
                      Swap pickup &amp; dropoff
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="passenger-dropoff"
                        className="text-xs font-semibold text-[#0B2545]"
                      >
                        Dropoff location
                      </label>
                      <button
                        type="button"
                        onClick={() => setActivePinTarget('dropoff')}
                        className={`text-[11px] font-semibold cursor-pointer ${
                          activePinTarget === 'dropoff' ? 'text-[#0152A7] underline' : 'text-[#0B2545]/65'
                        }`}
                      >
                        Pick on map
                      </button>
                    </div>
                    <input
                      id="passenger-dropoff"
                      type="text"
                      placeholder={`Enter dropoff in ${activeCity.name}`}
                      value={dropoffLocation}
                      onFocus={() => setActivePinTarget('dropoff')}
                      onChange={(e) => setDropoffLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-[12px] border border-[#D6E4F5] bg-white text-[#0B2545] focus:outline-none focus:border-[#0152A7]"
                    />
                  </div>
                </div>

                {/* Vehicle Selector */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#0B2545]">Vehicle option</p>
                  <div className="grid grid-cols-3 gap-2">
                    {VEHICLE_CATEGORIES.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVehicle(v.name)}
                        className={`p-2 rounded-[10px] border text-center transition-colors cursor-pointer ${
                          selectedVehicle === v.name
                            ? 'bg-[#0152A7] text-white border-[#0152A7]'
                            : 'bg-white text-[#0B2545] border-[#D6E4F5] hover:border-[#0152A7]'
                        }`}
                      >
                        <img
                          src={v.image}
                          alt={v.alt}
                          className="w-full h-12 object-cover rounded-[6px] mb-1.5"
                        />
                        <span className="block text-xs font-semibold">{v.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interconnected WhatsApp + Call CTAs */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppLink(whatsappTripMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm px-4 py-3 rounded-[12px] transition-colors text-center"
                >
                  WhatsApp {SITE_CONFIG.enquiryContact.local}
                </a>

                <a
                  href={SITE_CONFIG.enquiryContact.telHref}
                  className="inline-flex items-center justify-center bg-[#0152A7] hover:bg-[#013D7D] text-white font-display font-semibold text-sm px-4 py-3 rounded-[12px] transition-colors text-center tabular-nums"
                >
                  Call {SITE_CONFIG.enquiryContact.local}
                </a>
              </div>
            </div>

            {/* Right: Live Interactive Map */}
            <div className="lg:col-span-7">
              <PassengerCityMap
                city={activeCity}
                pickupLocation={pickupLocation}
                dropoffLocation={dropoffLocation}
                activeTarget={activePinTarget}
                onSelectLandmark={handleMapSelect}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed Vehicle Choices & Information */}
      <section className="py-14 lg:py-18 bg-[#F7F6F2]">
        <div className="section-container space-y-12">
          <FadeInSection className="space-y-6">
            <h2 className="section-heading text-[#0B2545]">
              Three Vehicle Choices
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VEHICLE_CATEGORIES.map((v) => (
                <div
                  key={v.id}
                  className="rounded-[16px] bg-white border border-[#D6E4F5] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={v.image}
                      alt={v.alt}
                      loading="lazy"
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6 space-y-2">
                      <h3 className="font-display font-semibold text-lg text-[#0B2545]">
                        {v.name}
                      </h3>
                      <p className="text-sm text-[#0B2545]/80 leading-relaxed">
                        {v.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      to={v.href}
                      className="text-xs font-semibold text-[#0152A7] hover:text-[#013D7D] underline"
                    >
                      View details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </FadeInSection>

          <Placeholder text={PASSENGERS_CONTENT.placeholder} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
