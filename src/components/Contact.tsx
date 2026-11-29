import { CONTACT_INFO, SITE_NAME } from '../data';

export function Contact() {
  const { mail: MailIcon, phone: PhoneIcon, mapPin: MapPinIcon } = CONTACT_INFO.icons;

  return (
    <section id="contact" className="py-20 bg-(--surface)">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] text-(--muted) uppercase mb-4">
              Contact Us
            </h2>
            <h3 className="text-4xl font-black tracking-tighter text-(--fg) mb-8">
              Let's Start Your Growth Journey
            </h3>
            <p className="text-lg text-(--muted) mb-8">
              Ready to elevate your brand? Reach out to us today for a consultation. 
              We are here to help you navigate the digital landscape and achieve your business goals.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-(--bg) border border-(--border)">
                  <MailIcon size={20} />
                </div>
                <span className="text-(--fg)">{CONTACT_INFO.email}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-(--bg) border border-(--border)">
                  <PhoneIcon size={20} />
                </div>
                <span className="text-(--fg)">{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-(--bg) border border-(--border)">
                  <MapPinIcon size={20} />
                </div>
                <span className="text-(--fg)">{CONTACT_INFO.address}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center md:items-start p-8 md:p-12 border border-(--border) bg-(--bg)">
            <h4 className="text-2xl font-bold mb-6">Direct Connection</h4>
            <p className="text-(--muted) mb-8 text-center md:text-left">
              The fastest way to reach our team is via WhatsApp. Click the button below to start a conversation.
            </p>
            <a
              href={CONTACT_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto text-center px-8 py-4 bg-(--fg) text-(--bg) font-bold tracking-widest uppercase hover:opacity-90 transition-opacity"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
