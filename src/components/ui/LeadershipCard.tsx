import Image from "next/image";
import { cn } from "@/lib/utils";

interface LeadershipCardProps {
    name: string;
    role: string;
    image: string;
    details: string;
    licenses?: string;
}

export default function LeadershipCard({ name, role, image, details, licenses }: LeadershipCardProps) {
    return (
        <div className="group h-[400px] w-full [perspective:1000px]">
            <div className="relative h-full w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

                {/* Front Face */}
                <div className="absolute inset-0 h-full w-full bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden [backface-visibility:hidden]">
                    <div className="h-3/4 relative">
                        <Image
                            src={image}
                            alt={name}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="absolute bottom-4 left-4">
                            <h3 className="text-xl font-bold text-white">{name}</h3>
                            <p className="text-accent-orange font-bold text-xs uppercase tracking-widest">{role}</p>
                        </div>
                    </div>
                    <div className="h-1/4 flex items-center justify-between px-6 bg-white">
                        <div className="text-gray-400 text-sm">Hover for details</div>
                        <div className="w-10 h-1 bg-accent-orange rounded-full"></div>
                    </div>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 h-full w-full rounded-xl bg-white text-primary border border-gray-100 p-8 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-center text-center">
                    <h3 className="text-2xl font-bold mb-2">{name}</h3>
                    <p className="text-accent-orange text-xs font-bold uppercase tracking-widest mb-6">{role}</p>
                    <div className="overflow-y-auto max-h-[200px] pr-2 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                            {details}
                        </p>
                        {licenses && (
                            <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-primary mt-2">
                                {licenses}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
