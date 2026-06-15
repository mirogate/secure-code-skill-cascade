---
id: dependencies-supply-chain
title: Dependency and supply-chain checks
load_when:
  - changing package manifests, lockfiles, build scripts, install scripts, CI, containers, or third-party SDKs
  - adding a new package, plugin, GitHub Action, container image, or CDN asset
risk_domains:
  - dependencies
  - supply chain
  - build integrity
references:
  - https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html
  - https://owasp.org/www-project-top-ten/
checks:
  - Check new dependencies are necessary, maintained, pinned, and not typosquatted.
  - Check lockfiles, install scripts, postinstall hooks, and transitive changes.
  - Check CI, actions, containers, and CDN assets are pinned or trusted appropriately.
expected_output:
  - Dependency risk summary.
  - Safer alternative, pinning, or removal recommendation where needed.
---

# dependencies-supply-chain

Use this module when code or config pulls executable code from outside the repository.

## Checks

- Confirm the package or action is necessary and has a clear maintenance signal.
- Inspect package name, publisher, repository, license, recent releases, and install scripts where practical.
- Review lockfile diffs, not only manifest diffs.
- Prefer pinned versions for packages, actions, images, and CDN assets.
- Avoid broad package permissions, unreviewed postinstall hooks, and untrusted build-time network fetches.
- Check whether a native extension, codegen step, or binary download changes the risk profile.
- Run available audit tooling, but do not treat a clean audit as complete review.

## Output

Return added or changed dependencies, lockfile impact, package-risk findings, commands run, and residual supply-chain risks.
