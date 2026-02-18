import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export default async function ServiceDetailPage({ params }: Props) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-20">
            <Link href="/services" className="inline-flex items-center text-sm text-secondary hover:text-primary mb-8">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    <div className="flex items-center gap-4 mb-6">
                        <span className="text-6xl">{service.icon}</span>
                        <h1 className="text-4xl font-bold text-primary">{service.title}</h1>
                    </div>

                    <div className="prose prose-lg max-w-none text-secondary">
                        <p className="text-xl leading-relaxed font-medium text-primary mb-6">
                            {service.description}
                        </p>
                        <p className="mb-6">
                            {service.details}
                        </p>
                        <p>
                            Whether you require complex structural analysis or straightforward load calculations, our team brings the same level of precision and dedication to every project. We utilize the latest software and engineering methodologies to ensure safety, efficiency, and full code compliance.
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-surface p-8 rounded-xl sticky top-24">
                        <h3 className="text-xl font-bold mb-4">Request this Service</h3>
                        <p className="text-secondary mb-6">
                            Need help with {service.title}? Contact us today for a consultation or proposal.
                        </p>
                        <Button className="w-full" asChild>
                            <Link href="/contact">Get a Quote</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
