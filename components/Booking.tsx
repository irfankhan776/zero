import React, { useState, useEffect, useMemo } from 'react';
import { SERVICES, OPENING_HOURS, OFFERS } from '../constants';

const barbers = ['Any Barber', 'Alex', 'Ben', 'Chris'];

const getAvailableTimeSlots = (date: string): string[] => {
    if (!date) return [];
    
    const selectedDate = new Date(date + 'T00:00:00');
    const dayOfWeek = selectedDate.getDay(); // 0=Sun, 1=Mon, etc.
    const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayOfWeek];

    const schedule = OPENING_HOURS.find(d => d.day === dayName);

    if (!schedule || schedule.hours === 'Closed') {
        return [];
    }

    const [startTime, endTime] = schedule.hours.split(' - ');
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    
    const slots: string[] = [];
    const currentTime = new Date(selectedDate);
    currentTime.setHours(startHour, startMin);

    const closingTime = new Date(selectedDate);
    closingTime.setHours(endHour, endMin);
    
    while(currentTime < closingTime) {
        slots.push(currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
        currentTime.setMinutes(currentTime.getMinutes() + 30); // 30 minute intervals
    }

    // Note: This is a simulation. A real implementation would check a backend against a calendar for busy slots.
    return slots;
};


const Booking: React.FC<{ selectedService: string }> = ({ selectedService }) => {
  const [step, setStep] = useState(1);
  const [bookingDetails, setBookingDetails] = useState({
    service: '',
    date: '',
    time: '',
    barber: 'Any Barber',
    coupon: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
    termsAccepted: false,
  });
  const [isBooked, setIsBooked] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setBookingDetails(prev => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const availableSlots = useMemo(() => getAvailableTimeSlots(bookingDetails.date), [bookingDetails.date]);
  
  useEffect(() => {
    // If the selected time is no longer available after date change, reset it
    if (bookingDetails.time && !availableSlots.includes(bookingDetails.time)) {
        setBookingDetails(prev => ({...prev, time: ''}));
    }
  }, [availableSlots, bookingDetails.time]);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    setBookingDetails(prev => ({ ...prev, [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Simulate booking submission
      console.log('Booking submitted:', bookingDetails);
      // Coupon logic simulation
      const appliedCoupon = OFFERS.find(o => o.code === bookingDetails.coupon.toUpperCase());
      if(appliedCoupon) {
        console.log(`Applied coupon: ${appliedCoupon.title}`);
      }
      setIsBooked(true);
    }
  };
  
  const resetBooking = () => {
    setIsBooked(false);
    setStep(1);
    setBookingDetails({ service: '', date: '', time: '', barber: 'Any Barber', coupon: '', name: '', email: '', phone: '', notes: '', termsAccepted: false });
  }

  if (isBooked) {
    return (
      <section>
        <div className="container mx-auto px-6 sm:px-6 lg:px-8 text-center glass-card rounded-lg p-8 md:p-12 max-w-2xl">
          <h2 className="text-4xl font-bold text-white">Appointment Confirmed</h2>
          <p className="text-cyan-400 mt-4 text-lg">Thank you, {bookingDetails.name}!</p>
          <p className="text-gray-300 mt-2">
            A confirmation for your <span className="font-bold">{bookingDetails.service}</span> with <span className="font-bold">{bookingDetails.barber}</span> on <span className="font-bold">{bookingDetails.date} at {bookingDetails.time} (CET/CEST)</span> has been sent to {bookingDetails.email}.
          </p>
          <button onClick={resetBooking} className="mt-8 px-8 py-4 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-md neon-glow-button">
            Book Another
          </button>
        </div>
      </section>
    );
  }

  const isStep1Valid = bookingDetails.service && bookingDetails.date && bookingDetails.time;
  const isStep2Valid = bookingDetails.name && bookingDetails.email && bookingDetails.phone && bookingDetails.termsAccepted;

  return (
    <section>
      <div className="container mx-auto px-6 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Book an Appointment</h2>
          <p className="text-gray-400 mt-2">Step into the future of grooming. All times are in Europe/Vienna (CET/CEST).</p>
          <div className="mt-4 w-24 h-1 mx-auto bg-cyan-400"></div>
        </div>
        <div className="glass-card rounded-lg p-8 md:p-12 max-w-3xl mx-auto">
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="service" className="block text-sm font-medium text-cyan-400 mb-2">1. Select Service</label>
                  <select id="service" name="service" value={bookingDetails.service} onChange={handleInputChange} required className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500">
                    <option value="" disabled>Choose a service...</option>
                    {SERVICES.map(s => <option key={s.name} value={s.name}>{s.name} - from €{s.price}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="barber" className="block text-sm font-medium text-cyan-400 mb-2">2. Preferred Barber (Optional)</label>
                  <select id="barber" name="barber" value={bookingDetails.barber} onChange={handleInputChange} className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500">
                    {barbers.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                 <div>
                  <label htmlFor="date" className="block text-sm font-medium text-cyan-400 mb-2">3. Select Date</label>
                  <input type="date" id="date" name="date" value={bookingDetails.date} onChange={handleInputChange} required min={new Date().toISOString().split('T')[0]} className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-cyan-400 mb-2">4. Select Time</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
                    {availableSlots.length > 0 ? availableSlots.map(time => (
                       <button type="button" key={time} onClick={() => setBookingDetails(prev => ({ ...prev, time }))} className={`p-3 rounded-md transition-colors ${bookingDetails.time === time ? 'bg-cyan-500 text-black' : 'bg-black/30 border border-white/20 hover:bg-cyan-500/20'}`}>{time}</button>
                    )) : <p className="text-gray-400 col-span-full">Please select a date to see available times. The shop is closed on Sundays and Mondays.</p>}
                  </div>
                </div>
                <button type="submit" disabled={!isStep1Valid} className="w-full mt-6 px-8 py-4 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-md neon-glow-button disabled:opacity-50 disabled:cursor-not-allowed md:col-span-2">
                  Next: Your Details
                </button>
              </div>
            )}
            {step === 2 && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-cyan-400 mb-2">Full Name</label>
                  <input type="text" id="name" name="name" value={bookingDetails.name} onChange={handleInputChange} required className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-cyan-400 mb-2">Email</label>
                  <input type="email" id="email" name="email" value={bookingDetails.email} onChange={handleInputChange} required className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500" />
                </div>
                 <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-cyan-400 mb-2">Phone</label>
                  <input type="tel" id="phone" name="phone" value={bookingDetails.phone} onChange={handleInputChange} required className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500" />
                </div>
                 <div>
                  <label htmlFor="coupon" className="block text-sm font-medium text-cyan-400 mb-2">Coupon Code (Optional)</label>
                  <input type="text" id="coupon" name="coupon" value={bookingDetails.coupon} onChange={handleInputChange} className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500" />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="notes" className="block text-sm font-medium text-cyan-400 mb-2">Notes (Optional)</label>
                  <textarea id="notes" name="notes" value={bookingDetails.notes} onChange={handleInputChange} rows={3} className="w-full bg-black/30 border border-white/20 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500"></textarea>
                </div>
                <div className="md:col-span-2 flex items-start">
                    <input id="termsAccepted" name="termsAccepted" type="checkbox" checked={bookingDetails.termsAccepted} onChange={handleInputChange} className="h-4 w-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500 mt-1" />
                    <label htmlFor="termsAccepted" className="ml-2 block text-sm text-gray-300">
                        I accept the <a href="#" className="underline hover:text-cyan-400">Terms & Conditions</a>.
                    </label>
                </div>
                 <div className="flex space-x-4 md:col-span-2">
                  <button type="button" onClick={() => setStep(1)} className="w-1/2 mt-6 px-8 py-4 bg-gray-600 text-white font-bold uppercase tracking-widest rounded-md hover:bg-gray-500 transition-colors">
                    Back
                  </button>
                  <button type="submit" disabled={!isStep2Valid} className="w-1/2 mt-6 px-8 py-4 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-md neon-glow-button disabled:opacity-50 disabled:cursor-not-allowed">
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;