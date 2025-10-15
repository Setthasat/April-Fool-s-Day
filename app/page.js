import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { FamousPranks } from "./components/FamousPranks";
import {FunFacts} from "./components/FunFacts"
import { History } from "./components/History";
export default function Home() {
const aprilFoolData = {
    hero: {
      title: "April Fool's Day",
      subtitle: "The only day when it's okay to fool your friends — and the world.",
      description: "Every April 1st, laughter takes over the globe. Brands prank their fans, friends pull playful tricks, and everyone learns to expect the unexpected. Let's explore the history, the why, and the funniest April Fool's moments.",
      ctaText: "Discover the Fun",
      image: "/images/april-fool-hero.png",
    },
    about: {
      title: "What is April Fool's Day?",
      description: "April Fool's Day, celebrated on April 1st, is a lighthearted tradition where people play harmless pranks and jokes on each other. The goal isn't to hurt feelings, but to spread laughter and a bit of confusion — all in good fun.",
      highlight: "It's a global day of humor, creativity, and surprise — where even big companies join in on the joke.",
    },
    history: {
      title: "How Did April Fool's Day Begin?",
      sections: [
        {
          heading: "A Calendar Mix-Up Theory",
          text: "Many historians believe the tradition started in 1582 when France switched from the Julian to the Gregorian calendar. Those who failed to realize the new year had moved to January 1st and continued celebrating it at the end of March were mocked as 'April Fools'.",
        },
        {
          heading: "Medieval Celebrations",
          text: "In parts of Europe, spring festivals already included pranks and costume play, blending easily into the April Fool's tradition we know today.",
        },
        {
          heading: "A Worldwide Phenomenon",
          text: "Over time, April Fool's Day spread across continents — from Europe to Asia — with each culture adding its own twist to the jokes and festivities.",
        },
      ],
    },
    famousPranks: {
      title: "Famous April Fool's Pranks by Big Brands",
      jokes: [
        {
          company: "Burger King",
          year: 1998,
          title: "The Left-Handed Whopper",
          description: "Burger King published a full-page ad announcing a new Whopper designed for left-handed customers. Thousands of people actually ordered it — not realizing it was the same burger, flipped in description only.",
          image: "/images/burger-king-left-handed-whopper.png",
        },
        {
          company: "KFC",
          year: 2019,
          title: "KFC's Edible Nail Polish",
          description: "KFC launched an ad campaign featuring edible nail polish that tasted like their signature chicken. It looked real — but of course, it wasn't.",
          image: "/images/kfc-edible-nailpolish.png",
        },
        {
          company: "Netflix",
          year: 2017,
          title: "Netflix Live",
          description: "Netflix announced a live broadcast featuring Will Arnett narrating everyday objects — from microwaves to staplers — as a 'relaxing' new show.",
          image: "/images/netflix-live.png",
        },
      ],
    },
    funFacts: {
      title: "Fun Facts You Didn't Know",
      items: [
        "In Scotland, April Fool's Day was once called 'Huntigowk Day', meaning 'Hunt the Fool'.",
        "In France, prank victims are called 'Poisson d'Avril' or 'April Fish'.",
        "Finland and Sweden celebrate with fake news headlines on TV and newspapers.",
        "Even NASA has joined in with space-related jokes in the past.",
      ],
    },
    footer: {
      quote: '"The first of April is the day we remember what we are the other 364 days of the year." — Mark Twain',
      links: [
        { text: "About", href: "#about" },
        { text: "History", href: "#history" },
        { text: "Famous Pranks", href: "#pranks" },
        { text: "Fun Facts", href: "#funfacts" },
      ],
    },
  };

  return (
    <div className="min-h-screen">
      <Hero data={aprilFoolData.hero} />
      <About data={aprilFoolData.about} />
      <History data={aprilFoolData.history} />
      <FamousPranks data={aprilFoolData.famousPranks} />
      <FunFacts data={aprilFoolData.funFacts} />
      <Footer data={aprilFoolData.footer} />
    </div>
  );
}
