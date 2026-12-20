"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { SafeImage } from "@/components/ui/safe-image";
import { Section } from "@/components/ui/section";
import { asset } from "@/utils/asset";
import { raw } from "@/utils/raw";

interface GalleryProps {
	images: string[];
	onOpen: (index: number) => void;
}

const arrowClass =
	"control flex h-10 w-10 items-center justify-center disabled:pointer-events-none disabled:opacity-40";

export function Gallery({ images, onOpen }: GalleryProps) {
	const t = useTranslations("screenshots");
	const captions = raw(t, "captions") as Record<string, string>;
	const captionFor = (src: string) =>
		captions[
			src
				.split("/")
				.pop()
				?.replace(/\.\w+$/, "") ?? ""
		] ?? "";
	const scroller = useRef<HTMLDivElement>(null);
	const [edge, setEdge] = useState({ start: true, end: false });

	const updateScrollEdges = useCallback(() => {
		const el = scroller.current;
		if (!el) return;
		setEdge({
			start: el.scrollLeft <= 4,
			end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
		});
	}, []);

	useEffect(() => {
		updateScrollEdges();
		window.addEventListener("resize", updateScrollEdges);
		return () => window.removeEventListener("resize", updateScrollEdges);
	}, [updateScrollEdges]);

	const scrollGallery = (dir: 1 | -1) => {
		const el = scroller.current;
		if (el)
			el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
	};

	return (
		<Section
			id="screenshots"
			title={t("title")}
			lead={t("lead")}
			stacked
			action={
				<div className="hidden gap-2 sm:flex">
					<button
						type="button"
						aria-label={t("previous")}
						disabled={edge.start}
						onClick={() => scrollGallery(-1)}
						className={arrowClass}
					>
						<FiChevronLeft size={18} strokeWidth={1.5} />
					</button>
					<button
						type="button"
						aria-label={t("next")}
						disabled={edge.end}
						onClick={() => scrollGallery(1)}
						className={arrowClass}
					>
						<FiChevronRight size={18} strokeWidth={1.5} />
					</button>
				</div>
			}
		>
			<div
				ref={scroller}
				onScroll={updateScrollEdges}
				className="scroll-thin -mx-5 snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 pb-8 pt-3 md:-mx-8 md:scroll-px-8 md:px-8"
			>
				<div className="flex gap-4">
					{images.map((src, index) => (
						<figure key={src} className="shrink-0 snap-start">
							<button
								type="button"
								onClick={() => onOpen(index)}
								aria-label={t("open", { n: index + 1 })}
								className="frame-phone block w-48 transition-transform duration-300 ease-out hover:-translate-y-1.5 md:w-56 xl:w-64"
							>
								<SafeImage
									src={asset(src)}
									alt={t("alt", { n: index + 1 })}
									width={644}
									height={1400}
									loading={index < 3 ? "eager" : "lazy"}
									decoding="async"
									className="aspect-[9/19.5] w-full object-cover"
								/>
							</button>
							<figcaption className="mt-4 max-w-48 text-sm text-ink-2 md:max-w-56 xl:max-w-64">
								{captionFor(src)}
							</figcaption>
						</figure>
					))}
				</div>
			</div>
		</Section>
	);
}
