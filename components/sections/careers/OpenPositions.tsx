import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { JOB_OPENINGS } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

export function OpenPositions() {
  return (
    <section className="jobs-section" id="open-positions">
      <div className="container">
        <Reveal className="section-header-center">
          <Eyebrow centered>We&apos;re Hiring</Eyebrow>
          <h2 className="section-heading">Explore Careers at PARCO Engineers</h2>
          <p className="section-subtitle">
            Join <strong>PARCO Engineers</strong> across our Vidyavihar corporate
            office, Kalamboli fabrication yard, and Navi Mumbai galvanizing operations.
          </p>
        </Reveal>

        <div className="jobs-grid">
          {JOB_OPENINGS.map((job, index) => (
            <Reveal
              as="article"
              key={job.title}
              delay={(index % 2) * 80}
              className="job-card chamfer-both-lg"
            >
              <div className="job-meta-top">
                <div className="job-type-salary">
                  {job.type} <span className="job-dot">&bull;</span> {job.salary}
                </div>
                <span className="job-pill">{job.location}</span>
              </div>
              <div className="job-body">
                <span className="job-dept">{job.department}</span>
                <h3 className="job-title">{job.title}</h3>
                <div className="job-bottom">
                  <p className="job-summary">{job.summary}</p>
                  <Link href={ROUTES.contact} className="btn btn-primary btn-apply">
                    Apply
                    <ArrowUpRightIcon width={14} height={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
