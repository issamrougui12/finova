'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Mohammed El Amrani',
    role: 'Directeur',
    company: 'TechStart Morocco',
    content:
      'Finova a completement transforme notre gestion comptable. Gain de temps incroyable et conseils toujours pertinents. Une equipe professionnelle et reactive.',
    rating: 5,
  },
  {
    name: 'Fatima Zahra Bennani',
    role: 'Gerant',
    company: 'FoodTech Tanger',
    content:
      'Grace a Finova, nous avons pu nous concentrer sur notre coeur de metier. La gestion fiscale et comptable est maintenant fluide et sans stress.',
    rating: 5,
  },
  {
    name: 'Ahmed Tazi',
    role: 'President',
    company: 'Cooperative Al Baraka',
    content:
      'Un accompagnement exceptionnel pour notre cooperative. Finova comprend vraiment les specificites de notre secteur et nous guide avec expertise.',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Temoignages
          </h2>
          <p className="text-lg text-gray-body max-w-2xl mx-auto">
            Decouvrez ce que nos clients disent de leur experience avec Finova
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              className="bg-white rounded-2xl p-8 border border-primary-light relative group hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote icon background */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote size={48} className="text-primary" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-primary fill-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-body leading-relaxed mb-6 relative z-10">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center text-white font-bold">
                  {testimonial.name.charAt(0)}
                </div>

                {/* Info */}
                <div>
                  <div className="font-bold text-dark">{testimonial.name}</div>
                  <div className="text-sm text-gray-body">
                    {testimonial.role} | {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
