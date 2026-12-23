import { Instagram, MessageCircle } from 'lucide-react';

export function ContactPage() {
  const whatsappHref =
    'https://wa.me/?text=Hi%20Explore%20The%20World%20With%20Me!%20I%20would%20love%20travel%20tips%20for%20my%20next%20trip.';
  const instagramHref = 'https://www.instagram.com/';

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <div className="rounded-3xl border border-[#e2e8f0] bg-[#f4f7fb] p-8 sm:p-12 text-center">
        <p className="text-xs font-semibold text-[#1d4ed8]">Contact</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a]">
          Let’s Connect
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-md mx-auto">
          Have a question about routes, budgets, or local food stops? Send a quick message on WhatsApp or follow along on Instagram.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1d4ed8] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#1e40af] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Me
          </a>

          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#1d4ed8] bg-white px-7 py-3.5 text-sm font-semibold text-[#1d4ed8] hover:bg-[#eff6ff] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
