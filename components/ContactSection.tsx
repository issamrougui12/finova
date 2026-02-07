'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { MapPin, Phone, Smartphone, Mail, Clock, MessageCircle, Linkedin, Facebook, Send } from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(10, 'Telephone requis'),
  service: z.string().optional(),
  message: z.string().min(10, 'Message requis (minimum 10 caractères)'),
  consent: z.boolean().refine((val) => val === true, 'Consentement requis'),
})

type ContactFormData = z.infer<typeof contactSchema>

const services = [
  'Creation de societe',
  'Financements et subventions',
  'Dissolution de societe',
  'Etude de projet',
  'Suivi comptable & declarations',
  'Analyse d\'entreprise',
]

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log('Form submitted:', data)
    setIsSubmitting(false)
    setIsSubmitted(true)
    reset()
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form - 60% */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-3">
              Contactez Finova
            </h2>
            <p className="text-gray-body mb-8">
              Remplissez le formulaire, nous vous recontacterons sous 24h
            </p>

            {isSubmitted ? (
              <div className="bg-primary-light rounded-2xl p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <Send className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-dark mb-2">Message envoye!</h3>
                <p className="text-gray-body">
                  Merci pour votre message. Notre equipe vous recontactera très bientot.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-dark font-semibold mb-2">
                    Nom complet *
                  </label>
                  <input
                    {...register('name')}
                    className="form-input"
                    placeholder="Votre nom complet"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email & Phone */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-dark font-semibold mb-2">
                      Email professionnel *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      className="form-input"
                      placeholder="votre@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-dark font-semibold mb-2">
                      Telephone *
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className="form-input"
                      placeholder="+212 6XX XXX XXX"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-dark font-semibold mb-2">
                    Type de service
                  </label>
                  <select {...register('service')} className="form-input">
                    <option value="">Selectionnez un service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-dark font-semibold mb-2">
                    Message / Decrivez votre projet *
                  </label>
                  <textarea
                    {...register('message')}
                    className="form-input min-h-[150px] resize-y"
                    placeholder="Decrivez votre projet ou vos besoins..."
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Consent */}
                <div className="flex items-start gap-3">
                  <input
                    {...register('consent')}
                    type="checkbox"
                    id="consent"
                    className="mt-1 w-5 h-5 rounded border-gray-border text-primary focus:ring-primary"
                  />
                  <label htmlFor="consent" className="text-gray-body text-sm">
                    J'accepte d'etre contacte par Finova
                  </label>
                </div>
                {errors.consent && (
                  <p className="text-red-500 text-sm">{errors.consent.message}</p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full md:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Envoyer le message
                    </>
                  )}
                </button>

                <p className="text-gray-light text-xs">
                  En soumettant ce formulaire, vous acceptez notre politique de confidentialite.
                </p>
              </form>
            )}
          </motion.div>

          {/* Contact Info - 40% */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h3 className="text-xl font-bold text-dark mb-6">Nos coordonnees</h3>

            <div className="bg-primary-light rounded-2xl p-8 space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="icon-circle w-12 h-12 flex-shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <div className="font-semibold text-dark mb-1">Adresse</div>
                  <div className="text-gray-body text-sm">
                    Tanger, Maroc
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="icon-circle w-12 h-12 flex-shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <div className="font-semibold text-dark mb-1">Telephone fixe</div>
                  <a href="tel:+212538452057" className="text-gray-body text-sm hover:text-primary transition-colors">
                    05 38 45 20 57
                  </a>
                </div>
              </div>

              {/* Mobile */}
              <div className="flex gap-4">
                <div className="icon-circle w-12 h-12 flex-shrink-0">
                  <Smartphone size={22} />
                </div>
                <div>
                  <div className="font-semibold text-dark mb-1">Mobile / WhatsApp</div>
                  <a href="tel:+212668035201" className="text-gray-body text-sm hover:text-primary transition-colors block">
                    06 68 03 52 01
                  </a>
                  <a
                    href="https://wa.me/212668035201"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-sm mt-3 py-2 px-4"
                  >
                    <MessageCircle size={16} />
                    Discuter maintenant
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="icon-circle w-12 h-12 flex-shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <div className="font-semibold text-dark mb-1">Email</div>
                  <a href="mailto:contact@finova.ma" className="text-gray-body text-sm hover:text-primary transition-colors block">
                    contact@finova.ma
                  </a>
                  <a href="mailto:info@rouguitech.com" className="text-gray-body text-sm hover:text-primary transition-colors block">
                    info@rouguitech.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="icon-circle w-12 h-12 flex-shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <div className="font-semibold text-dark mb-1">Horaires d'ouverture</div>
                  <div className="text-gray-body text-sm space-y-1">
                    <p>Lundi - Vendredi: 9h - 18h</p>
                    <p>Samedi: 9h - 13h</p>
                    <p>Dimanche: Ferme</p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="pt-4 border-t border-white/50">
                <div className="font-semibold text-dark mb-3">Reseaux sociaux</div>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
                  >
                    <Linkedin size={18} className="text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
                  >
                    <Facebook size={18} className="text-white" />
                  </a>
                  <a
                    href="https://wa.me/212668035201"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
                  >
                    <MessageCircle size={18} className="text-white" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
