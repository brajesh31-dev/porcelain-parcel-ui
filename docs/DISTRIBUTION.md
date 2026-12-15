# Distribution

| Channel | Verified option |
| --- | --- |
| GitHub Pages | [Open the gallery](https://brajesh31-dev.github.io/porcelain-parcel-ui/) or the three standalone routes without an install. The [version marker](https://brajesh31-dev.github.io/porcelain-parcel-ui/version.json) identifies the deployed source commit. |
| GitHub Packages | [The umbrella and three instrument packages](https://github.com/users/brajesh31-dev/packages?repo_name=porcelain-parcel-ui) are listed at `1.0.0`. |
| GitHub Release | [v1.0.0](https://github.com/brajesh31-dev/porcelain-parcel-ui/releases/tag/v1.0.0) contains four package tarballs, the source ZIP and `SHA256SUMS`. |
| Public npm | A separate registry. A GitHub Package listing does not establish public npm availability. |

In the consumer project's `.npmrc`, map the scope only:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Follow the [GitHub npm registry guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry) to authenticate safely. Don't commit a token or place it in issue reproductions. Install the umbrella or one instrument:

~~~sh
npm install @brajesh31-dev/porcelain-parcel-ui@1.0.0
# Or choose one:
npm install @brajesh31-dev/porcelain-parcel-ui-carton-fit@1.0.0
~~~

If you don't need registry access, obtain the matching tarball and `SHA256SUMS` from the release. Verify the selected file, then pass its local path to `npm install --ignore-scripts`. For example:

~~~sh
archive=brajesh31-dev-porcelain-parcel-ui-carton-fit-1.0.0.tgz
sum="$(grep -F "$archive" SHA256SUMS)"
test -n "$sum" && printf '%s\n' "$sum" | sha256sum --check -
~~~

The package install, Pages and release checks are independent. Offline packaging in [the contributor workflow](../CONTRIBUTING.md) tests registration but does not publish anything.
