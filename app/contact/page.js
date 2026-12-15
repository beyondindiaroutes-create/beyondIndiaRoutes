import QRBooking from '@/components/QRBooking';
import { BUSINESS } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  title: 'Contact Us — Book Your Bodh Gaya Trip',
  description: 'Call, WhatsApp or send an enquiry for Bodh Gaya, Rajgir and Nalanda tours, airport pickup and rooms near the Mahabodhi Temple. We reply 24/7.',
  path: '/contact',
});
export default function Contact() {
  return (
    <>
      <section className="section !pb-0">
        <p className="eyebrow">Contact us</p>
        <h1 className="h2 mt-3">We’re awake when you land</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <a className="glass rounded-3xl p-6" href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}>📞<p className="mt-2 font-display text-lg">{BUSINESS.phone}</p><p className="text-xs opacity-60">24/7</p></a>
          <a className="glass rounded-3xl p-6" href={`mailto:${BUSINESS.email}`}>✉️<p className="mt-2 font-display text-lg">{BUSINESS.email}</p></a>
          <div className="glass rounded-3xl p-6">📍<p className="mt-2 font-display text-lg">{BUSINESS.address}</p></div>
        </div>
      </section>
      <QRBooking />
    </>
  );
}
