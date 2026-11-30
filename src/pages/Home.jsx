import Hero from '../components/Hero'
import { Trusted, Semesters, Courses, Notes, Why, Testimonials, Faq, CtaBanner } from '../components/Sections'

export default function Home() {
  return (
    <main>
      <Hero /><Trusted /><Semesters /><Courses /><Notes /><Why /><Testimonials /><Faq /><CtaBanner />
    </main>
  )
}
