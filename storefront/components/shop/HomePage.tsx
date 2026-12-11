"use client";
import { useShop } from "./Store";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { collectionUrl, inCollection, photo } from "@/lib/catalog";
import { Grid } from "./Shopping";
const slides = [
  {
    image: "hero-frames",
    category: "The frame collection",
    title: "Portraits of the past",
    cta: "Shop photo frames",
    slug: "photo-frames",
    alt: "Gilded botanical picture frames arranged on burgundy velvet",
  },
  {
    image: "hero-decor",
    category: "Premium decor",
    title: "The sculptural edit",
    cta: "Explore decor",
    slug: "premium-collection",
    alt: "Brass sculptures and carved bookends on a dark wooden console",
  },
  {
    image: "hero-ganesh",
    category: "The devotional collection",
    title: "A place for devotion",
    cta: "Shop god idols",
    slug: "god-idols",
    alt: "A brass Ganesha with a lit oil lamp and marigolds",
  },
  {
    image: "hero-kitchen",
    category: "Kitchen & dining",
    title: "At the Indian table",
    cta: "Explore kitchenware",
    slug: "kitchen-dining",
    alt: "Copper drinkware and brass serving dishes in warm sunlight",
  },
];
export function HomePage() {
  const {
    catalog: { products },
  } = useShop();
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % slides.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [paused]);
  const select = (n: number) => {
    setPaused(true);
    setIndex((n + slides.length) % slides.length);
  };
  const s = slides[index];
  return (
    <main>
      <section
        className="hero"
        aria-roledescription="carousel"
        aria-label="Featured collections"
        onFocusCapture={() => setPaused(true)}
      >
        <img
          key={s.image}
          className="hero-photo"
          src={photo(s.image)}
          alt={s.alt}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-copy" key={s.title}>
          <span className="hero-kicker">{s.category}</span>
          <h1>{s.title}</h1>
          <a href={collectionUrl(s.slug)} className="hero-cta">
            {s.cta}
          </a>
        </div>
        <button
          className="slide-control prev"
          aria-label="Previous collection"
          onClick={() => select(index - 1)}
        >
          <ChevronLeft />
        </button>
        <button
          className="slide-control next"
          aria-label="Next collection"
          onClick={() => select(index + 1)}
        >
          <ChevronRight />
        </button>
        <div className="dots">
          {slides.map((v, i) => (
            <button
              key={v.image}
              aria-label={"Show " + v.category}
              aria-current={index === i}
              onClick={() => select(i)}
            >
              <span />
            </button>
          ))}
        </div>
      </section>
      <section className="section wrap">
        <h2>Premium decor</h2>
        <Grid
          items={inCollection("premium-collection", products).slice(0, 4)}
        />
        <a className="section-link" href="/collections/premium-collection">
          Explore all
        </a>
      </section>
      <section className="section categories wrap">
        <h2>Shop by category</h2>
        <div className="category-grid">
          {[
            ["bookends", "Bookends", "bookends"],
            ["frame", "Photo Frames", "photo-frames"],
            ["vase", "Vases", "vases"],
          ].map(([id, name, slug]) => (
            <a key={id} href={collectionUrl(slug)}>
              <img src={photo(id)} loading="lazy" alt="" />
              <span>{name}</span>
            </a>
          ))}
        </div>
      </section>
      <section className="garden">
        <img
          src={photo("birdbath")}
          loading="lazy"
          alt="Stone birdbath among garden foliage"
        />
        <div>
          <h2>Garden decor</h2>
          <p>Stone birds, quiet corners and a little space outdoors.</p>
          <a className="outline" href="/collections/garden-decor">
            Shop the collection
          </a>
        </div>
      </section>
      <section className="section wrap">
        <h2>New arrivals</h2>
        <Grid
          items={inCollection("new-arrivals", products).slice(-4).reverse()}
        />
        <a href="/collections/new-arrivals" className="section-link">
          Explore all
        </a>
      </section>
      <a className="feature-banner" href="/collections/god-idols">
        <img src={photo("hero-ganesh")} alt="" loading="lazy" />
        <div>
          <h2>God idols</h2>
          <span className="hero-cta">Discover the collection</span>
        </div>
      </a>
      <section className="section wrap">
        <h2>Kitchenware</h2>
        <Grid items={inCollection("kitchen-dining", products).slice(0, 4)} />
        <a className="section-link" href="/collections/kitchen-dining">
          Explore all
        </a>
      </section>
    </main>
  );
}
