import type { ComponentType } from 'react';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import StorageIcon from '@mui/icons-material/Storage';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import InsightsIcon from '@mui/icons-material/Insights';
import WebIcon from '@mui/icons-material/Web';
import GroupsIcon from '@mui/icons-material/Groups';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import type { Capability, SocialLink } from '../content';

type IconComponent = ComponentType<SvgIconProps>;

/** Maps a capability's `icon` key to a concrete MUI icon component. */
export const capabilityIcons: Record<Capability['icon'], IconComponent> = {
  cloud: CloudQueueIcon,
  backend: StorageIcon,
  ai: AutoAwesomeIcon,
  data: InsightsIcon,
  frontend: WebIcon,
  leadership: GroupsIcon,
};

/** Maps a social link's `icon` key to a concrete MUI icon component. */
export const socialIcons: Record<SocialLink['icon'], IconComponent> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: MailOutlinedIcon,
  resume: DescriptionOutlinedIcon,
};
