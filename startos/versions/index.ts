import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_0_5_0_0 } from './v0.5.0_0'
import { v_0_5_1_0 } from './v0.5.1_0'
import { v_0_6_0_0 } from './v0.6.0_0'
import { v_0_7_0_0 } from './v0.7.0_0'
import { v_0_8_0_0 } from './v0.8.0_0'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_0_8_0_0, v_0_7_0_0, v_0_6_0_0, v_0_5_1_0, v_0_5_0_0],
})
