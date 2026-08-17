import CTASection from '../components/CTASection.jsx'
import FarmHighlights from '../components/FarmHighlights.jsx'
import FarmStory from '../components/FarmStory.jsx'
import HeroCarousel from '../components/HeroCarousel.jsx'
import Introduction from '../components/Introduction.jsx'
import LatestUpdates from '../components/LatestUpdates.jsx'

function Home() {
  return <><HeroCarousel /><Introduction /><FarmHighlights /><FarmStory /><LatestUpdates /><CTASection /></>
}

export default Home
