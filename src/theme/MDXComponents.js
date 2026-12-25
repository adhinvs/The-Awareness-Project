import MDXComponents from '@theme-original/MDXComponents';
import EmergencyHelp, {HelpBox, NeedHelp} from '@site/src/components/EmergencyHelp';
import CountryHelp from '@site/src/components/CountryHelp';
import {Domains, Paths} from '@site/src/components/Welcome';
import * as Module from '@site/src/components/Module';
import * as Guide from '@site/src/components/Guide';

// Components listed here can be used in any module without an import.
export default {
  ...MDXComponents,
  EmergencyHelp,
  HelpBox,
  NeedHelp,
  CountryHelp,
  Domains,
  Paths,
  ...Module,
  ...Guide,
};
