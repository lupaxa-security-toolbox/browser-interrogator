<p align="center">
  <a href="https://github.com/lupaxa-security-toolbox">
    <img src="https://raw.githubusercontent.com/the-lupaxa-project/brand-assets/master/logos/organisations/security-toolbox/readme-logo.png" alt="Security Toolbox" />
  </a>
</p>

<h1 align="center">Browser Interrogator</h1>

Site pages live in `mkdocs/` and publish to
<https://browserinterrogator.com/>.

The address lookup worker answers only a browser on that site, or on
`https://www.browserinterrogator.com`. Another website cannot call it. A
program that sets its own `Origin` header still can. When the worker is
running on your own machine, a page at `localhost` or `127.0.0.1` can call
that local worker.

```bash
make init
make python-install-dev
make mkdocs-serve
```

<a href="https://github.com/the-lupaxa-project">
    <img src="https://raw.githubusercontent.com/the-lupaxa-project/brand-assets/master/logos/components/footer-for-child-orgs.svg" alt="The Lupaxa Project Footer" width="100%" />
</a>
