interface StatusPageProps {
	code?: string;
	title: string;
	body: string;
	children: React.ReactNode;
}

export function StatusPage({ code, title, body, children }: StatusPageProps) {
	return (
		<main
			id="main"
			className="flex min-h-[calc(100svh-320px)] flex-col items-center justify-center px-5 py-16 text-center md:px-8"
		>
			{code && <p className="mb-4 text-ink-2">{code}</p>}
			<h1 className="mb-4 text-5xl sm:text-6xl">{title}</h1>
			<p className="mb-8 max-w-sm text-base leading-relaxed text-ink-2">
				{body}
			</p>
			{children}
		</main>
	);
}
