'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	{
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		languageOptions: {
			globals: {
				ve: 'readonly'
			}
		},
		rules: {
			'no-unused-vars': 'warn',
			'no-jquery/no-global-selector': 'warn',
			'no-useless-call': 'warn',
			'valid-jsdoc': 'off',
			'new-cap': 'off',
			'prefer-const': 'warn',
			'no-jquery/no-done-fail': 'warn'
		}
	}
] );
