import { useState } from 'react';
import { Plane, Globe, Map, Hotel, Search, Calendar, Users, MapPin, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BookingWidget() {
  const [activeTab, setActiveTab] = useState('flights');
  const [searchParams, setSearchParams] = useState({
    destination: '',
    departureDate: '',
    returnDate: '',
    travelers: '1 Traveler',
    visaType: 'Tourist Visa',
    tourDuration: '5-10 Days',
    hotelRooms: '1 Room, 2 Guests',
  });

  const tabs = [
    { id: 'flights', label: 'Flights', icon: Plane },
    { id: 'visa', label: 'Visa Services', icon: Globe },
    { id: 'tours', label: 'Tour Packages', icon: Map },
    { id: 'hotels', label: 'Hotels', icon: Hotel },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for luxury ${activeTab} with parameters:\n${JSON.stringify(searchParams, null, 2)}`);
  };

  const handleInputChange = (name, value) => {
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full bg-white rounded-[24px] shadow-2xl p-6 sm:p-8 border border-custom-border relative z-20">
      {/* Tabs */}
      <div className="flex border-b border-custom-border mb-8 overflow-x-auto gap-4 sm:gap-6 pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 py-3 px-4 font-bold text-sm rounded-xl transition-all duration-300 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-sky-blue text-primary-blue shadow-sm'
                  : 'text-gray-text hover:text-dark-text hover:bg-light-bg'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Content */}
      <form onSubmit={handleSearch} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Column 1: Destination / Target */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold text-dark-text/80 uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-primary-blue" />
              <span>
                {activeTab === 'visa' ? 'Visa Country' : 'Destination'}
              </span>
            </label>
            <input
              type="text"
              required
              placeholder={
                activeTab === 'flights'
                  ? 'Where from / to?'
                  : activeTab === 'visa'
                  ? 'Target Country (e.g. UK, Schengen)'
                  : activeTab === 'tours'
                  ? 'Destination Theme / Region'
                  : 'City, resort or hotel'
              }
              value={searchParams.destination}
              onChange={(e) => handleInputChange('destination', e.target.value)}
              className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text font-medium transition-colors"
            />
          </div>

          {/* Column 2: Date 1 */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold text-dark-text/80 uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-primary-blue" />
              <span>
                {activeTab === 'visa' ? 'Preferred Travel Date' : activeTab === 'hotels' ? 'Check-in' : 'Departure'}
              </span>
            </label>
            <input
              type="date"
              required
              value={searchParams.departureDate}
              onChange={(e) => handleInputChange('departureDate', e.target.value)}
              className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text font-medium transition-colors"
            />
          </div>

          {/* Column 3: Date 2 / Option */}
          <div className="space-y-2">
            {activeTab === 'flights' || activeTab === 'hotels' ? (
              <>
                <label className="flex items-center gap-1.5 text-xs font-bold text-dark-text/80 uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5 text-primary-blue" />
                  <span>{activeTab === 'hotels' ? 'Check-out' : 'Return'}</span>
                </label>
                <input
                  type="date"
                  required
                  value={searchParams.returnDate}
                  onChange={(e) => handleInputChange('returnDate', e.target.value)}
                  className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text font-medium transition-colors"
                />
              </>
            ) : activeTab === 'visa' ? (
              <>
                <label className="flex items-center gap-1.5 text-xs font-bold text-dark-text/80 uppercase tracking-wider">
                  <Briefcase className="w-3.5 h-3.5 text-primary-blue" />
                  <span>Visa Type</span>
                </label>
                <select
                  value={searchParams.visaType}
                  onChange={(e) => handleInputChange('visaType', e.target.value)}
                  className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text font-medium transition-colors"
                >
                  <option value="Tourist Visa">Tourist Visa</option>
                  <option value="Business Visa">Business Visa</option>
                  <option value="Student Visa">Student Visa</option>
                  <option value="Family Reunion">Family Reunion</option>
                </select>
              </>
            ) : (
              <>
                <label className="flex items-center gap-1.5 text-xs font-bold text-dark-text/80 uppercase tracking-wider">
                  <ClockIcon className="w-3.5 h-3.5 text-primary-blue" />
                  <span>Tour Duration</span>
                </label>
                <select
                  value={searchParams.tourDuration}
                  onChange={(e) => handleInputChange('tourDuration', e.target.value)}
                  className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text font-medium transition-colors"
                >
                  <option value="3-5 Days">3-5 Days</option>
                  <option value="5-10 Days">5-10 Days</option>
                  <option value="10-15 Days">10-15 Days</option>
                  <option value="15+ Days">15+ Days</option>
                </select>
              </>
            )}
          </div>

          {/* Column 4: Selection / Travelers */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold text-dark-text/80 uppercase tracking-wider">
              <Users className="w-3.5 h-3.5 text-primary-blue" />
              <span>{activeTab === 'hotels' ? 'Rooms & Guests' : 'Travelers'}</span>
            </label>
            {activeTab === 'hotels' ? (
              <select
                value={searchParams.hotelRooms}
                onChange={(e) => handleInputChange('hotelRooms', e.target.value)}
                className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text font-medium transition-colors"
              >
                <option value="1 Room, 1 Guest">1 Room, 1 Guest</option>
                <option value="1 Room, 2 Guests">1 Room, 2 Guests</option>
                <option value="2 Rooms, 4 Guests">2 Rooms, 4 Guests</option>
                <option value="Bespoke Family Suite">Bespoke Family Suite</option>
              </select>
            ) : (
              <select
                value={searchParams.travelers}
                onChange={(e) => handleInputChange('travelers', e.target.value)}
                className="w-full bg-light-bg border border-custom-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-blue text-dark-text font-medium transition-colors"
              >
                <option value="1 Traveler">1 Traveler</option>
                <option value="2 Travelers">2 Travelers</option>
                <option value="3-5 Travelers">3-5 Travelers</option>
                <option value="Group 6+ Travelers">Group 6+ Travelers</option>
              </select>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="btn-premium btn-glow px-8 py-3.5 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary-blue/30 text-sm w-full md:w-auto"
          >
            <Search className="w-4 h-4" />
            <span>Search & Book</span>
          </button>
        </div>
      </form>
    </div>
  );
}

// Simple local clock icon for tour tab
function ClockIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
