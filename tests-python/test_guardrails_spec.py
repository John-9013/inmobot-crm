"""
Autor: John Edison Sarmiento Jaimes
Proyecto: InmoBot CRM - Pruebas de reglas deterministas (pytest)
"""

import json
import subprocess
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
PHP_RULES = PROJECT_ROOT / "backend-php" / "src" / "GuardrailRules.php"


def run_php(expression: str):
    php_file = json.dumps(PHP_RULES.as_posix())
    code = f'require {php_file}; echo json_encode({expression}, JSON_THROW_ON_ERROR);'
    result = subprocess.run(
        ["php", "-r", code],
        cwd=PROJECT_ROOT,
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(result.stdout)


def test_identification_requires_exactly_11_ascii_digits():
    results = run_php(
        "["
        "\\InmoBot\\GuardrailRules::validateElevenDigitId('12345678901'),"
        "\\InmoBot\\GuardrailRules::validateElevenDigitId('1234567890'),"
        "\\InmoBot\\GuardrailRules::validateElevenDigitId('123456789012'),"
        "\\InmoBot\\GuardrailRules::validateElevenDigitId('1234567890a1'),"
        "\\InmoBot\\GuardrailRules::validateElevenDigitId('123-456-789-01')"
        "]"
    )

    assert results == [True, False, False, False, False]


def test_24_hour_window_includes_boundary_and_rejects_old_or_future_messages():
    results = run_php(
        "["
        "\\InmoBot\\GuardrailRules::isWithin24HourWindow("
        "new \\DateTimeImmutable('2026-01-01T00:00:00+00:00'),"
        "new \\DateTimeImmutable('2026-01-02T00:00:00+00:00')),"
        "\\InmoBot\\GuardrailRules::isWithin24HourWindow("
        "new \\DateTimeImmutable('2026-01-01T00:00:00+00:00'),"
        "new \\DateTimeImmutable('2026-01-02T00:00:01+00:00')),"
        "\\InmoBot\\GuardrailRules::isWithin24HourWindow("
        "new \\DateTimeImmutable('2026-01-02T00:00:01+00:00'),"
        "new \\DateTimeImmutable('2026-01-02T00:00:00+00:00'))"
        "]"
    )

    assert results == [True, False, False]


def test_human_takeover_and_approved_template_policy():
    results = run_php(
        "["
        "\\InmoBot\\GuardrailRules::evaluateOutboundPolicy(true, true, true),"
        "\\InmoBot\\GuardrailRules::evaluateOutboundPolicy(false, false, true),"
        "\\InmoBot\\GuardrailRules::evaluateOutboundPolicy(false, false, false),"
        "\\InmoBot\\GuardrailRules::evaluateOutboundPolicy(false, true, false)"
        "]"
    )

    assert [result["channel_mode"] for result in results] == [
        "human_takeover",
        "template_only",
        "blocked_window",
        "free_text_structured",
    ]
    assert [result["allowed"] for result in results] == [False, True, False, True]
