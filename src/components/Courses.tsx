import { siteConfig } from '../config/siteConfig'
import { CourseCard } from './ui/CourseCard'
import { SectionHeading } from './ui/SectionHeading'

export function Courses() {
  return (
    <section id="courses" className="relative overflow-hidden bg-[#070b14] py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" aria-hidden="true" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Our Courses"
          title="Programmes at KSA Classes"
          description="From beginner spoken English and grammar foundations to personality development, communication skills, interview preparation, and public speaking."
          light
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {siteConfig.courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
