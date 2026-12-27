<?php

declare(strict_types=1);

/**
 * Autor: John Edison Sarmiento Jaimes
 * Proyecto: InmoBot CRM - Reglas deterministas para agente WhatsApp/IA
 */

namespace InmoBot;

use DateTimeImmutable;

final class GuardrailRules
{
    public static function validateElevenDigitId(string $value): bool
    {
        return preg_match('/\A[0-9]{11}\z/', $value) === 1;
    }

    public static function isWithin24HourWindow(
        DateTimeImmutable $lastUserMessageAt,
        DateTimeImmutable $now
    ): bool {
        $secondsElapsed = $now->getTimestamp() - $lastUserMessageAt->getTimestamp();

        return $secondsElapsed >= 0 && $secondsElapsed <= 86400;
    }

    /**
     * @return array{allowed: bool, channel_mode: string, reason: string}
     */
    public static function evaluateOutboundPolicy(
        bool $humanTakeoverActive,
        bool $within24Hours,
        bool $hasApprovedTemplate
    ): array {
        if ($humanTakeoverActive) {
            return [
                'allowed' => false,
                'channel_mode' => 'human_takeover',
                'reason' => 'Conversación pausada por asesor humano.',
            ];
        }

        if (!$within24Hours) {
            return [
                'allowed' => $hasApprovedTemplate,
                'channel_mode' => $hasApprovedTemplate ? 'template_only' : 'blocked_window',
                'reason' => $hasApprovedTemplate
                    ? 'Fuera de ventana de 24h: solo plantillas aprobadas.'
                    : 'Fuera de ventana de 24h sin plantilla aprobada.',
            ];
        }

        return [
            'allowed' => true,
            'channel_mode' => 'free_text_structured',
            'reason' => 'Dentro de ventana de 24h: respuesta estructurada permitida.',
        ];
    }
}
