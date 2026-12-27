import type { CSSProperties, ReactNode } from "react";
import type { AppInfo } from "@/lib/app";
import { LEGAL_PATHS } from "@/lib/config/nav";
import { SITE } from "@/lib/config/site";
import type { FaqEntry, HomeCopy } from "@/lib/content";
import { asset } from "@/utils/asset";
import { DayNight } from "./DayNight";
import { Deck } from "./Deck";
import { QuestionCard } from "./QuestionCard";
import { SpringLab } from "./SpringLab";

// A plain text button: Apple's marketing rules allow only its official badge with the Apple logo, never a homemade one.
const Get = ({ label }: { label: string }) => (
	<a className="get" href={SITE.appStoreUrl}>
		{label}
	</a>
);

export function Hero({ copy, app }: { copy: HomeCopy["hero"]; app: AppInfo }) {
	const { score, count } = app.rating;
	return (
		<section className="hero">
			<div className="wrap">
				<h1>
					{copy.title}
					<br /> <span className="hl">{copy.mark}</span>
				</h1>
				<p className="lead">{copy.lead}</p>
				<div className="acts">
					<Get label={copy.get} />
					<a className="more" href="#how">
						{copy.how}
					</a>
				</div>
				<p className="facts">
					{copy.facts}
					{count > 0 && (
						<>
							<br />
							{copy.rating
								.replace("{score}", String(score))
								.replace("{count}", String(count))}
						</>
					)}
				</p>
				<DayNight
					label={copy.lamp}
					nightAlt={copy.nightAlt}
					dayAlt={copy.dayAlt}
				/>
			</div>
		</section>
	);
}

interface SheetProps {
	id: string;
	index: number;
	copy: { tab: string; title: string; text: string };
	children: ReactNode;
}

const Sheet = ({ id, index, copy, children }: SheetProps) => (
	<li className="sheet" id={id} style={{ "--i": index } as CSSProperties}>
		<a className="tab" href={`#${id}`}>
			<b>{index + 1}</b>
			{copy.tab}
		</a>
		<div className="say">
			<h3 tabIndex={-1}>{copy.title}</h3>
			<p>{copy.text}</p>
		</div>
		{children}
	</li>
);

/** A highlighter stroke, in percent of the picture it lies on. */
const Pen = ({
	area,
	...at
}: Record<"left" | "width" | "top" | "height", string> & {
	area?: boolean;
}) => <span className={area ? "pen area" : "pen"} style={at} />;

export const Steps = ({
	copy,
	card,
}: {
	copy: HomeCopy["steps"];
	card: HomeCopy["card"];
}) => (
	<section className="desk" id="how">
		<div className="wrap">
			<div className="head">
				<h2>{copy.title}</h2>
				<p className="lead">{copy.lead}</p>
			</div>
			<Deck>
				<Sheet id="read" index={0} copy={copy.read}>
					<div className="art">
						<div className="pic tall">
							<img
								src={asset("/assets/detail/handout.jpg")}
								width={1400}
								height={1250}
								loading="lazy"
								alt={copy.read.alt}
							/>
							<Pen left="36.3%" width="19.2%" top="88.2%" height="7.8%" />
						</div>
					</div>
				</Sheet>
				<Sheet id="write" index={1} copy={copy.write}>
					<div className="art bleed">
						<div className="pic">
							<img
								src={asset("/assets/home/work.webp")}
								width={1600}
								height={1677}
								loading="lazy"
								alt={copy.write.alt}
							/>
						</div>
					</div>
				</Sheet>
				<Sheet id="ask" index={2} copy={copy.ask}>
					<div className="art">
						<QuestionCard copy={card} />
					</div>
				</Sheet>
				<Sheet id="return" index={3} copy={copy.return}>
					<div className="art bleed">
						<div className="pic">
							<img
								src={asset("/assets/home/back.webp")}
								width={1600}
								height={1677}
								loading="lazy"
								alt={copy.return.alt}
							/>
							<Pen area left="52.3%" width="41%" top="33%" height="31%" />
						</div>
					</div>
				</Sheet>
			</Deck>
		</div>
	</section>
);

export const Lab = ({ copy }: { copy: HomeCopy["lab"] }) => (
	<section className="band">
		<div className="wrap lab">
			<div>
				<h2>{copy.title}</h2>
				<p className="lead">{copy.lead}</p>
			</div>
			<SpringLab copy={copy} />
		</div>
	</section>
);

export const Beside = ({ copy }: { copy: HomeCopy["beside"] }) => (
	<section className="sec" id="screens">
		<div className="wrap beside">
			<div className="head">
				<h2>{copy.title}</h2>
				<p className="lead">{copy.lead}</p>
			</div>
			<div className="slab">
				<img
					src={asset("/assets/home/spread.webp")}
					width={2336}
					height={1333}
					loading="lazy"
					alt={copy.alt}
				/>
			</div>
		</div>
	</section>
);

export const Pocket = ({ copy }: { copy: HomeCopy["pocket"] }) => (
	<section className="wrap pocket">
		<div>
			<h2>{copy.title}</h2>
			<p className="lead">{copy.lead}</p>
		</div>
		<ul className="phones">
			{copy.phones.map(({ src, alt, caption }) => (
				<li key={src}>
					<div className="f">
						<img
							src={asset(src)}
							width={900}
							height={1392}
							loading="lazy"
							alt={alt}
						/>
					</div>
					<p className="cap">{caption}</p>
				</li>
			))}
		</ul>
	</section>
);

export const Features = ({ copy }: { copy: HomeCopy["features"] }) => (
	<section className="wrap features" id="features">
		<div className="head">
			<h2>{copy.title}</h2>
		</div>
		<ul className="index">
			{copy.items.map(({ title, text }) => (
				<li key={title}>
					<h3>{title}</h3>
					<p>{text}</p>
				</li>
			))}
		</ul>
	</section>
);

export const Privacy = ({ copy }: { copy: HomeCopy["privacy"] }) => (
	<section className="band own">
		<div className="wrap">
			<h2>{copy.title}</h2>
			<dl>
				{copy.items.map(({ title, text }) => (
					<div key={title}>
						<dt>{title}</dt>
						<dd>{text}</dd>
					</div>
				))}
			</dl>
			<a href={asset(LEGAL_PATHS.privacy)}>{copy.link}</a>
		</div>
	</section>
);

/** The support address and the Support page are links wherever an answer names them. */
function linked(answer: string) {
	const links: Record<string, string> = {
		"Support page": asset(LEGAL_PATHS.support),
		[SITE.supportEmail]: `mailto:${SITE.supportEmail}`,
	};
	return answer
		.split(new RegExp(`(${Object.keys(links).join("|")})`))
		.map((part) =>
			links[part] ? (
				<a key={part} href={links[part]}>
					{part}
				</a>
			) : (
				part
			),
		);
}

export const Questions = ({
	title,
	items,
}: {
	title: string;
	items: FaqEntry[];
}) => (
	<section className="sec" id="faq">
		<div className="wrap qa">
			<h2>{title}</h2>
			<div>
				{items.map(({ question, answer }) => (
					<details key={question}>
						<summary>
							{question}
							<svg viewBox="0 0 20 20" aria-hidden="true">
								<path d="M10 3v14M3 10h14" />
							</svg>
						</summary>
						<p>{linked(answer)}</p>
					</details>
				))}
			</div>
		</div>
	</section>
);

/** A letter to the maker, ready to be written in the reader's own mail app. */
function letter(subject: string, body = "") {
	const parts = [`subject=${encodeURIComponent(subject)}`];
	if (body) parts.push(`body=${encodeURIComponent(body)}`);
	return `mailto:${SITE.supportEmail}?${parts.join("&")}`;
}

const day = new Intl.DateTimeFormat("en-US", {
	month: "long",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});

export const Talk = ({ copy }: { copy: HomeCopy["talk"] }) => (
	<section className="wrap talk" id="feedback">
		<div>
			<h2>{copy.title}</h2>
			<p className="lead">{copy.lead}</p>
			<div className="acts">
				<a className="get" href={letter(copy.ideaSubject)}>
					{copy.idea}
				</a>
				<a
					className="more"
					href={letter(copy.problemSubject, copy.problemBody)}
				>
					{copy.problem}
				</a>
			</div>
			<p className="cap">
				<a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
				<br />
				{copy.privacy}
				<br />
				<a href={`${SITE.appStoreUrl}?action=write-review`}>{copy.review}</a>
			</p>
		</div>
		<div className="log">
			<h3>{copy.changes}</h3>
			<ol>
				{copy.versions.map(({ version, date, text }) => (
					<li key={version}>
						<strong>{version}</strong>
						<time dateTime={date}>{day.format(new Date(date))}</time>
						<p>{text}</p>
					</li>
				))}
			</ol>
		</div>
	</section>
);

export const End = ({ copy, get }: { copy: HomeCopy["end"]; get: string }) => (
	<section className="wrap end">
		<img src={asset(SITE.logo)} width={96} height={96} alt="" />
		<h2>{copy.title}</h2>
		<p className="lead">
			{copy.needs} {copy.languages} <span lang="zh-Hans">简体中文</span>.
		</p>
		<Get label={get} />
	</section>
);
