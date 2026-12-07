"""Legal pages keep mail addresses out of the HTML."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEGAL = ROOT / "mkdocs" / "legal"
MKDOCS_YML = (ROOT / "mkdocs.yml").read_text(encoding="utf-8")
LEGAL_MAIL = (ROOT / "mkdocs/assets/javascript/legal-mail.js").read_text(encoding="utf-8")


def test_legal_pages_have_no_mailto_or_address() -> None:
    for path in LEGAL.glob("*.md"):
        text = path.read_text(encoding="utf-8")
        assert "mailto:" not in text
        assert "@" not in text
        assert "data-legal-mail" in text


def test_site_loads_jantiscrape_after_jquery() -> None:
    jquery = MKDOCS_YML.index("assets/javascript/vendor/jquery.min.js")
    plugin = MKDOCS_YML.index("assets/javascript/vendor/jantiscrape.js")
    filler = MKDOCS_YML.index("assets/javascript/legal-mail.js")
    assert jquery < plugin < filler


def test_filler_keeps_the_address_in_pieces() -> None:
    assert "compliance@thelupaxaproject.org" not in LEGAL_MAIL
    assert "legal@thelupaxaproject.org" not in LEGAL_MAIL
    assert 'user: "compliance"' in LEGAL_MAIL
    assert 'user: "legal"' in LEGAL_MAIL
    assert 'domain: "thelupaxaproject.org"' in LEGAL_MAIL
    assert ".jantiscrape(" in LEGAL_MAIL
