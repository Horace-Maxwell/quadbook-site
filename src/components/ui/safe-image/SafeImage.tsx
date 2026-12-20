"use client";

import { type ComponentProps, useEffect, useRef } from "react";
import { asset } from "@/utils/asset";

export const PLACEHOLDER_SRC = asset("/placeholder.svg");

export function swapToPlaceholder(img: HTMLImageElement) {
	if (img.getAttribute("src") === PLACEHOLDER_SRC) return;
	console.error(`Image failed to load: ${img.currentSrc || img.src}`);
	img.removeAttribute("srcset");
	img.src = PLACEHOLDER_SRC;
}

export function SafeImage({
	alt,
	src,
	...props
}: ComponentProps<"img"> & { alt: string }) {
	const ref = useRef<HTMLImageElement>(null);

	// An image that failed before hydration never reaches React's onError.
	useEffect(() => {
		const img = ref.current;
		if (img?.complete && img.naturalWidth === 0) swapToPlaceholder(img);
	}, []);

	return (
		<img
			ref={ref}
			alt={alt}
			src={typeof src === "string" ? asset(src) : src}
			onError={(e) => swapToPlaceholder(e.currentTarget)}
			{...props}
		/>
	);
}
