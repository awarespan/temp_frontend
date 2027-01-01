# AWARESPAN Volunteer Portal — UI System

## Product character

This is a node-hosted volunteer control surface, not a marketing landing page. The interface should feel like a precise edge-operations console: direct, calm, evidence-led and usable on phones as well as desktop screens. The local node is the destination; the portal must not imply a cloud relay.

## Visual tokens

| Token  | Value     | Use                                        |
| ------ | --------- | ------------------------------------------ |
| Void   | `#000000` | Main canvas and high-contrast surfaces     |
| Carbon | `#1a1a1a` | Secondary panels and grouped controls      |
| Iron   | `#3c3c3c` | Hairline borders and separators            |
| Steel  | `#737373` | Quiet metadata and disabled states         |
| Fog    | `#bfbfbf` | Secondary readable text                    |
| Paper  | `#f5f5f5` | Primary text                               |
| Ember  | `#ff4f2b` | Primary action and important state accents |

Use square geometry: zero-radius controls, thin borders, no decorative shadows and no UI gradients. Orange is a functional signal, not a background decoration.

## Typography

- Inter for body copy, explanatory text and display headings.
- Chivo Mono for navigation, buttons, labels, timestamps, telemetry, identifiers and terminal output.
- Display headings use a light weight; body text uses regular weight. Avoid bold all-caps paragraphs.
- Use compact mono labels to distinguish machine state from human explanations.

## Layout and components

- Header: AWARESPAN wordmark, node/connection status, contract reference, configuration and operator authentication.
- Main workspace: volunteer controls, live media preview, session metrics and detection evidence. Use a clear hierarchy rather than decorative card stacks.
- Terminal logs: scrollable, selectable, timestamped and visually secondary to the active session controls.
- Modals: solid dark surface, thin border, clear title and close/cancel action. No shadows or rounded corners.
- Mobile: stack panels in task order, keep the primary volunteer action reachable, and allow evidence/log content to scroll without horizontal overflow.

## Runtime states that the UI must distinguish

- Mock mode is explicit and visually unmistakable; production builds must set `VITE_MOCK_MODE=false`.
- Camera and microphone are separate inputs. Speaker playback is Pi-owned output and must never be treated as proof that browser microphone input is unavailable.
- Request only media sources the node advertises as supported. A rejected microphone source must be stopped without terminating an otherwise working camera donation.
- Do not report a source as active merely because the node granted a capability; acknowledge only the source requested for the current session.
- Offline, permission-denied, connecting, rejected and user-stopped states must remain distinguishable.

## Accessibility and interaction

- All controls must be keyboard reachable with visible focus indicators.
- Preserve readable contrast for secondary text; do not use colour as the only state indicator.
- Buttons and inputs need explicit labels and disabled states. Destructive stop actions must be clear and deliberate.
- Respect reduced-motion preferences; motion is only for feedback, never decoration.
