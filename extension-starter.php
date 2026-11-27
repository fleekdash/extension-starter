<?php
/**
 * Plugin Name:       FleekDash Extension Starter
 * Plugin URI:        https://github.com/fleekdash/extension-starter
 * Description:       The reference FleekDash extension scaffold: one iframe app route, one native dashboard page, one settings field, declarative data sources, typed SDK usage. Rename ids/prefixes and build from here.
 * Version:           0.2.0
 * Requires at least: 6.5
 * Requires PHP:      8.0
 * Requires Plugins:  fleekdash
 * Author:            FleekDash
 * Author URI:        https://fleekdash.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 */

defined('ABSPATH') || exit;

const FLEEKDASH_STARTER_ID = 'extension-starter';

/**
 * Demo REST endpoints backing the manifest `data_sources[]`.
 *
 * The `ext-rest` connector fetches each declared `rest_route` (site-relative,
 * mounted under /wp-json automatically) and projects the payload onto the
 * declared `shape`. What a source returns is your data — these return static
 * demo values; replace with real queries.
 *
 * Contract per shape:
 * - metric-cards: a card array (or {cards: [...]}) of
 *   {id: string, value: number, format?, currency?, growth?, changeValue?,
 *   changeType?, sparkline?}. The first card re-keys to the source id, so a
 *   widget item bound to `ext.<id>.<name>` resolves it.
 * - table-rows: an array of row objects. `columns` on the manifest drives
 *   the grid; undeclared columns derive from the first row.
 */
function fleekdash_starter_rest_cards(): WP_REST_Response
{
    return new WP_REST_Response([
        [
            'id' => 'ext.' . FLEEKDASH_STARTER_ID . '.cards',
            'value' => 1284,
            'format' => 'number',
            'growth' => 12.5,
            'changeValue' => '+12.5%',
            'changeType' => 'positive',
            'sparkline' => [
                ['date' => '2026-10-01', 'value' => 940],
                ['date' => '2026-10-08', 'value' => 1010],
                ['date' => '2026-10-15', 'value' => 1160],
                ['date' => '2026-10-22', 'value' => 1284],
            ],
        ],
    ]);
}

function fleekdash_starter_rest_tasks(): WP_REST_Response
{
    return new WP_REST_Response([
        ['id' => 'task-1', 'title' => 'Wire the iframe route', 'assignee' => 'Ada', 'status' => 'done'],
        ['id' => 'task-2', 'title' => 'Declare a native page', 'assignee' => 'Grace', 'status' => 'in-progress'],
        ['id' => 'task-3', 'title' => 'Bind a data source', 'assignee' => 'Linus', 'status' => 'todo'],
    ]);
}

add_action('rest_api_init', static function (): void {
    $authenticated = static function (): bool {
        return \is_user_logged_in();
    };
    \register_rest_route('extension-starter/v1', '/cards', [
        'methods' => 'GET',
        'callback' => 'fleekdash_starter_rest_cards',
        'permission_callback' => $authenticated,
    ]);
    \register_rest_route('extension-starter/v1', '/tasks', [
        'methods' => 'GET',
        'callback' => 'fleekdash_starter_rest_tasks',
        'permission_callback' => $authenticated,
    ]);
});
