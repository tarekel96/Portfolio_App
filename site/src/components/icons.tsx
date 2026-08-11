import type { ComponentType } from 'react';
import CodeIcon from '@mui/icons-material/Code';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import InsightsIcon from '@mui/icons-material/Insights';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import type { ExpertiseArea, SocialLink } from '../content';

type IconComponent = ComponentType<SvgIconProps>;

/** Maps an expertise area's `icon` key to a concrete MUI icon component. */
export const expertiseIcons: Record<ExpertiseArea['icon'], IconComponent> = {
  fullstack: CodeIcon,
  cloud: CloudQueueIcon,
  data: InsightsIcon,
  ai: AutoAwesomeIcon,
};

/** Maps a social link's `icon` key to a concrete MUI icon component. */
export const socialIcons: Record<SocialLink['icon'], IconComponent> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: MailOutlinedIcon,
  resume: DescriptionOutlinedIcon,
};
