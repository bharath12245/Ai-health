import { DashboardNav } from "@/pages/PatientDashboard";
import { useCareGuard } from "@/context/CareGuardContext";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useCallback } from "react";

const MEMORIES = [
  { id: 1, image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000&auto=format&fit=crop", title: "Family picnic", date: "May 2023" },
  { id: 2, image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop", title: "Sarah's graduation", date: "June 2022" },
  { id: 3, image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=1000&auto=format&fit=crop", title: "Christmas dinner", date: "Dec 2023" },
  { id: 4, image: "https://images.unsplash.com/photo-1542037104857-ffbb0b915525?q=80&w=1000&auto=format&fit=crop", title: "Trip to the lake", date: "Aug 2021" },
];

export default function MemoryPage() {
  const { patient } = useCareGuard();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  if (!patient) return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <DashboardNav role="patient" />
      <main className="container py-8 max-w-4xl">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-extrabold text-foreground flex items-center gap-3">
            <Heart className="w-8 h-8 text-destructive" /> Memory Album
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">Your favorite moments, handpicked by your family.</p>
        </div>

        <div className="relative bg-card rounded-3xl p-4 md:p-8 shadow-card border border-border">
          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex">
              {MEMORIES.map((memory) => (
                <div className="flex-[0_0_100%] min-w-0 pl-4 first:pl-0" key={memory.id}>
                  <div className="relative aspect-[4/3] w-full group overflow-hidden rounded-2xl">
                    <img
                      src={memory.image}
                      alt={memory.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent flex flex-col justify-end p-6 md:p-10 pointer-events-none">
                      <h3 className="text-white text-3xl md:text-4xl font-extrabold drop-shadow-md">{memory.title}</h3>
                      <p className="text-white/90 text-xl font-medium drop-shadow-md">{memory.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button 
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:translate-x-4 w-12 h-12 bg-background/80 backdrop-blur border border-border rounded-full flex items-center justify-center shadow-elevated hover:bg-background transition-colors z-10"
            onClick={scrollPrev}
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>
          <button 
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:-translate-x-4 w-12 h-12 bg-background/80 backdrop-blur border border-border rounded-full flex items-center justify-center shadow-elevated hover:bg-background transition-colors z-10"
            onClick={scrollNext}
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>
        </div>
      </main>
    </div>
  );
}
