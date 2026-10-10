import { Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import AdSlot from "@/components/AdSlot";
import { symphonyLessons, symphonyTitle } from "@/data/energySymphony";
import symphonyImage from "@/assets/energy-symphony.jpg";
import NotFound from "@/pages/NotFound";

const cite = (text: string) => text.split(/(\[\d+\])/g).map((part, i) => {
  const match = part.match(/^\[(\d+)\]$/);
  return match ? <a key={i} href={`#source-${match[1]}`} aria-label={`Source ${match[1]}`} className="text-primary hover:underline align-super text-xs">{part}</a> : <Fragment key={i}>{part}</Fragment>;
});

const EnergySymphony = () => {
  const { slug } = useParams();
  const index = symphonyLessons.findIndex(lesson => lesson.slug === slug);
  const lesson = symphonyLessons[index];
  if (!lesson) return <NotFound />;
  const previous = symphonyLessons[index - 1];
  const next = symphonyLessons[index + 1];
  const words = lesson.sections.flatMap(section => section.paragraphs).join(" ").split(/\s+/).length;

  return (
    <div className="container py-10 sm:py-12">
      <article className="max-w-4xl mx-auto min-w-0">
        <Link to="/learn" className="inline-flex items-center gap-2 text-primary hover:underline mb-6 text-sm"><ArrowLeft className="h-4 w-4" /> Back to Learn</Link>
        <header className="mb-8">
          <p className="text-primary font-medium mb-3">{symphonyTitle}</p>
          <p className="text-sm text-muted-foreground mb-3">Part {index + 1} of 3 · {Math.ceil(words / 200)} min read</p>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">{lesson.title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{lesson.summary}</p>
        </header>
        <figure className="mb-8">
          <img src={symphonyImage} alt="Illustration of nuclear generation, wind turbines, solar panels, and transmission lines sharing a landscape" width={1536} height={768} className="w-full aspect-[2/1] object-cover rounded-lg" />
          <figcaption className="text-xs text-muted-foreground mt-2">Illustrative energy landscape · AI-generated, not an actual project site.</figcaption>
        </figure>
        <nav aria-label="Energy Symphony lessons" className="grid sm:grid-cols-3 gap-3 border-y border-border py-5 mb-8">
          {symphonyLessons.map((item, i) => <Link key={item.slug} to={`/learn/energy-symphony/${item.slug}`} aria-current={i === index ? "page" : undefined} className={`text-sm leading-relaxed hover:underline ${i === index ? "text-primary font-semibold" : "text-muted-foreground"}`}><span className="block text-xs mb-1">Part {i + 1}</span>{item.title}</Link>)}
        </nav>
        <aside className="border-l-4 border-secondary pl-5 mb-10"><p className="text-xs uppercase font-semibold text-muted-foreground mb-2">The central idea</p><p className="text-foreground leading-relaxed">{lesson.takeaway}</p></aside>
        <div className="max-w-3xl space-y-9">
          {lesson.sections.map((section, i) => <section key={section.title}>
            <h2 className="font-heading text-2xl font-semibold text-foreground mb-4">{section.title}</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">{section.paragraphs.map(paragraph => <p key={paragraph}>{cite(paragraph)}</p>)}</div>
            {i === 2 && <AdSlot placement="mid-article" className="mt-8" />}
          </section>)}
        </div>
        <section className="border-y border-border py-7 my-10">
          <h2 className="font-heading text-xl font-semibold mb-3">{lesson.example.title}</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">{lesson.example.question}</p>
          <details className="text-sm leading-relaxed"><summary className="cursor-pointer text-primary font-medium">Answer & discussion</summary><p className="mt-3 text-muted-foreground">{lesson.example.answer}</p></details>
        </section>
        <section aria-labelledby="sources-heading" className="mb-10">
          <h2 id="sources-heading" className="font-heading text-xl font-semibold mb-4">Sources & Further Reading</h2>
          <ol className="list-decimal pl-5 space-y-3 text-sm">{lesson.sources.map((source, i) => <li key={source.url} id={`source-${i + 1}`} className="scroll-mt-24 pl-1"><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">{source.title} <ExternalLink className="inline h-3 w-3" /></a></li>)}</ol>
        </section>
        <nav aria-label="Continue learning" className="border-t border-border pt-6 grid sm:grid-cols-2 gap-6">
          {previous ? <Link to={`/learn/energy-symphony/${previous.slug}`} className="text-primary hover:underline"><span className="flex gap-2 items-center text-xs mb-2"><ArrowLeft className="h-4 w-4" /> Previous lesson</span>{previous.title}</Link> : <Link to="/learn" className="text-primary hover:underline">Explore all learning topics</Link>}
          {next ? <Link to={`/learn/energy-symphony/${next.slug}`} className="text-primary hover:underline sm:text-right"><span className="flex gap-2 items-center sm:justify-end text-xs mb-2">Next lesson <ArrowRight className="h-4 w-4" /></span>{next.title}</Link> : <Link to="/learn" className="text-primary hover:underline sm:text-right">Return to Learn <ArrowRight className="inline h-4 w-4" /></Link>}
        </nav>
      </article>
    </div>
  );
};

export default EnergySymphony;