import { siteConfig } from '../config/siteConfig'
import { CourseCard } from './ui/CourseCard'
import { SectionHeading } from './ui/SectionHeading'

export function Courses() {
  return (
    <section id="courses" className="bg-ice py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Our Courses"
          title="Programmes at KSA Classes"
          description="From beginner spoken English to interview and public speaking preparation, choose a course that matches your goals at KSA Classes in Bhandara."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {siteConfig.courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
