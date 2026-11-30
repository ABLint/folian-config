import type { NextRequest } from 'next/server';
import { modelCatalogCacheControl, serveConfigDocument } from '../../../lib/config-response';
import { modelsDocument } from '../../../lib/documents';
import { modelsDocumentSchema } from '../../../lib/schemas';

export const dynamic = 'force-dynamic';

export function GET(request: NextRequest) {
	return serveConfigDocument(request, modelsDocument, modelsDocumentSchema, {
		cacheControl: modelCatalogCacheControl,
		disableCdnCache: true,
	});
}

export function OPTIONS() {
	return new Response(null, {
		status: 204,
		headers: {
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
			'Access-Control-Allow-Headers': 'Cache-Control, If-None-Match',
			'Cache-Control': 'no-store',
		},
	});
}
