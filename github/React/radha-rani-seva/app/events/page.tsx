"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface EventType {
  _id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string;
  status: string;
}

export default function EventsPage() {
  const { t } = useLanguage();
  const [events, setEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch events from the API we built earlier
    async function fetchEvents() {
      try {
        const res = await fetch("/api/events");
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.error("Failed to load events");
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4 text-orange-600">{t.events.title}</h1>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        {t.events.subtitle}
      </p>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 bg-orange-50 rounded-lg">
          <h3 className="text-xl font-medium text-gray-500">{t.events.noEvents}</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <Card key={event._id} className="overflow-hidden hover:shadow-lg transition-shadow border-orange-100">
              <div className="relative h-48 w-full bg-gray-200">
                <img 
                  src={event.imageUrl || "/placeholder.jpg"} 
                  alt={event.title}
                  className="object-cover w-full h-full"
                />
                <div className="absolute top-2 right-2 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-orange-600 uppercase">
                  {event.status}
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl text-gray-800">{event.title}</CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-sm line-clamp-3">
                  {event.description}
                </p>
                
                <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-2 text-orange-500" />
                    <span className="font-semibold mr-1">{t.events.date}:</span>
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mr-2 text-orange-500" />
                    <span className="font-semibold mr-1">{t.events.loc}:</span>
                    {event.location}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}