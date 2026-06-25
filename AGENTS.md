# Prototype Instructions

Run the local server yourself and open the preview in the in-app browser. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

## HJ's Work Space Prototype Decisions

- Use `HJ's Work Space` as the current brand label across entrance and admission ticket concepts.
- First interaction: closed museum doors on load; hovering/focusing the entrance reveals the open-door state and a floating admission ticket; clicking the ticket tears/fades it and enters the gallery.
- The visitor journey map starts after entry at `About HJ`, not on the initial entrance screen, and continues through `Exit`.
- Project Hall uses a three-part exhibit layout with side exhibits smaller and the center exhibit emphasized inside a glass display case. Clicking the center exhibit opens a right-side detail panel with a future `체험하기` action.
- Use placeholder copy with `TODO copy` comments so the user can replace text later.
- Desktop-first only for the first prototype pass; mobile behavior is intentionally deferred.
