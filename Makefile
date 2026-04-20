EXCLUDE_DIRS := -not -path '*/.*' -not -path '*/node_modules/*' -not -path '*/dist/*'

.PHONY: build

build:
	npm ci
	npm run build
	npm run db:wipe
	npm run migrate
	npm run db:seed
	npm run oauth:install
	npm run dev