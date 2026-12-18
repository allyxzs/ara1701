.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1701 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1701 demo

grafico:
	./bin/ara1701 grafico > assets/grafico.svg

serve:
	./bin/ara1701 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1701 grafico > /tmp/ara1701-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1701-grafico-check.svg
	./bin/ara1701 demo > /dev/null
	./bin/ara1701 compare exemplo/formacoes.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
