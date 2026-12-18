import { useEffect } from 'react'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Intro from '../components/Intro'
import Services from '../components/ServiceSection'
import Portfolio from '../components/Portfolio'
import Why from '../components/Why'
import Process from '../components/Process'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'

export default function Home() {
  useEffect(() => { document.title = 'ImpactX Marketing | Web Development, Google Ads & AI Automation' }, [])
  return <><Hero /><Marquee /><Intro /><Services /><Portfolio /><Why /><Process /><FAQ /><CTA /></>
}
