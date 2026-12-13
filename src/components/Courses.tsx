import { siteConfig } from '../config/siteConfig'
import { CourseCard } from './ui/CourseCard'
import { SectionHeading } from './ui/SectionHeading'

export function Courses() {
  return (
    <section id="courses" className="bg-white py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Our Courses"
          title="Courses for Every Age Group"
          description="From beginner spoken English and grammar foundations to personality development, communication skills, interview preparation, and public speaking."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {siteConfig.courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
