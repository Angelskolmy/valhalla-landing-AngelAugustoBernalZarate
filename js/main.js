const carousel = document.querySelector("[data-testimonial-carousel]");

if (carousel) {
    const viewport = carousel;
    const track = carousel.querySelector(".testimonial-track");
    const previousButton = document.querySelector("[data-testimonial-prev]");
    const nextButton = document.querySelector("[data-testimonial-next]");
    const cards = Array.from(track.querySelectorAll("[data-testimonial-card]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (cards.length > 1 && previousButton && nextButton) {
        cards.forEach((card, index) => {
            card.dataset.testimonialIndex = String(index);
        });

        const cloneCard = (card) => {
            const clone = card.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            clone.dataset.testimonialClone = "true";
            clone.removeAttribute("id");
            clone.querySelectorAll("a, button, input, select, textarea, [tabindex]").forEach((element) => {
                element.setAttribute("tabindex", "-1");
            });
            return clone;
        };

        track.prepend(cloneCard(cards[cards.length - 1]));
        track.append(cloneCard(cards[0]));

        let position = 1;
        let isAnimating = false;

        const stepSize = () => {
            const firstCard = track.querySelector("[data-testimonial-card]");
            const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
            return firstCard.getBoundingClientRect().width + gap;
        };

        const updateActiveCard = () => {
            const activeIndex = (position - 1 + cards.length) % cards.length;
            track.querySelectorAll("[data-testimonial-card]").forEach((card) => {
                const isActive = Number(card.dataset.testimonialIndex) === activeIndex;
                card.classList.toggle("is-active", isActive);

                if (!card.hasAttribute("aria-hidden")) {
                    if (isActive) {
                        card.setAttribute("aria-current", "true");
                    } else {
                        card.removeAttribute("aria-current");
                    }
                }
            });
        };

        const setTrackPosition = (animate) => {
            track.style.transition = animate ? "" : "none";
            track.style.transform = `translate3d(-${position * stepSize()}px, 0, 0)`;
        };

        const finishAnimation = () => {
            if (position === 0) {
                position = cards.length;
            } else if (position === cards.length + 1) {
                position = 1;
            }

            updateActiveCard();
            setTrackPosition(false);
            requestAnimationFrame(() => {
                track.style.transition = "";
            });
            isAnimating = false;
        };

        const moveCarousel = (direction) => {
            if (isAnimating) {
                return;
            }

            isAnimating = true;
            position += direction;
            updateActiveCard();
            setTrackPosition(true);

            if (reducedMotion.matches) {
                finishAnimation();
            }
        };

        previousButton.addEventListener("click", () => moveCarousel(-1));
        nextButton.addEventListener("click", () => moveCarousel(1));

        viewport.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                moveCarousel(-1);
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                moveCarousel(1);
            }
        });

        track.addEventListener("transitionend", (event) => {
            if (event.target === track && event.propertyName === "transform" && isAnimating) {
                finishAnimation();
            }
        });

        window.addEventListener("resize", () => {
            if (!isAnimating) {
                setTrackPosition(false);
            }
        });

        updateActiveCard();
        setTrackPosition(false);
    }
}
