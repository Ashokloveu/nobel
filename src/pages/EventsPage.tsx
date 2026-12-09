import React, { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { PageId, EventItem } from '../types';
import { EVENTS } from '../data/mockData';

interface EventsPageProps {
  onNavigate: (page: PageId) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const [registeredEvents, setRegisteredEvents] = useState<Record<string, boolean>>({});

  const handleRegister = (id: string) => {
    setRegisteredEvents((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              Campus Activities
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              News &amp; Upcoming Events
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Explore extracurricular seminars, hackathons, sports tournaments, and community outreach programs at Nobel Multiple College.
            </p>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EVENTS.map((event) => {
              const isRegistered = registeredEvents[event.id];

              return (
                <div
                  key={event.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Event Banner Image if present */}
                    {event.image && (
                      <div className="relative h-48 overflow-hidden bg-slate-100">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 right-3 bg-[#091b36] text-white font-bold text-xs px-3 py-1 rounded-full shadow">
                          {event.category}
                        </div>
                      </div>
                    )}

                    <div className="p-6 space-y-4">
                      {/* Date & Time Row */}
                      <div className="flex items-center gap-4 text-xs font-semibold text-orange-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{event.day} {event.month} {event.year}</span>
                        </div>
                        <span>&bull;</span>
                        <div className="flex items-center gap-1 text-slate-500">
                          <Clock className="w-4 h-4" />
                          <span>{event.time}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 font-display">
                        {event.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {event.fullDetails}
                      </p>

                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>Venue: <strong>{event.venue}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-2">
                    <span className="text-xs font-bold text-slate-400">
                      Open to all enrolled students &amp; faculty
                    </span>

                    {event.registrationOpen && (
                      <button
                        onClick={() => handleRegister(event.id)}
                        className={`text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                          isRegistered
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow'
                        }`}
                      >
                        {isRegistered ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>RSVP Confirmed!</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>RSVP / Register</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
