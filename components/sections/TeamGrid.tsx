import { Reveal } from "@/components/common/Reveal";
import { LinkedInIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SITE } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";
import type { TeamMember } from "@/types";

interface TeamGridProps {
  members: TeamMember[];
  stagger?: number;
  staggerGroupSize?: number;
  genericSocialLabels?: boolean;
}

export function TeamGrid({
  members,
  stagger = 90,
  staggerGroupSize = 4,
  genericSocialLabels = false,
}: TeamGridProps) {
  return (
    <div className="team-grid">
      {members.map((member, index) => (
        <Reveal
          as="article"
          key={member.name}
          delay={(index % staggerGroupSize) * stagger}
          className="team-card chamfer-both-lg"
        >
          <Img
            className="team-card-img"
            src={member.image}
            alt={member.alt ?? member.name}
            sizes={SIZES.quarter}
          />
          <div className="team-card-scrim" />
          <div className="team-card-info">
            <h3 className="team-name">{member.name}</h3>
            <p className="team-role">{member.role}</p>
            <div className="team-socials">
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chamfer"
                aria-label={
                  genericSocialLabels ? "LinkedIn" : `${member.name} on LinkedIn`
                }
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
