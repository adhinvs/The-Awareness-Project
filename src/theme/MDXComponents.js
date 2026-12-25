import MDXComponents from '@theme-original/MDXComponents';
import EmergencyHelp, {HelpBox} from '@site/src/components/EmergencyHelp';
import * as Module from '@site/src/components/Module';

// Components listed here can be used in any module without an import.
export default {
  ...MDXComponents,
  EmergencyHelp,
  HelpBox,
  ...Module,
};
