
const lexer = (source) => {
    let pos = 0;
    const tokens = [];

    const addToken = (type, value) => {
        tokens.push({ type, value });
    };

    while (pos < source.length) {
        const char = source[pos];

        // Skip whitespace
        if (/\s/.test(char)) {
            pos++;
            continue;
        }

        // Identify identifiers
        const identifier = source.slice(pos).match(/^[a-zA-Z_][a-zA-Z0-9_]*/);

        if (identifier) {
            addToken("IDENTIFIER", identifier[0]);
            pos += identifier[0].length;
            continue;
        }

        // Identify numbers
        const number = source.slice(pos).match(/^\d+/);

        if (number) {
            addToken("NUMBER", number[0]);
            pos += number[0].length;
            continue;
        }

        // Identify single-character tokens
        const operators = {
            "=": "ASSIGN",
            "+": "ADD",
            "*": "MULTIPLY",
            "-": "SUB",
            ";": "SEMICOLON"
        };

        if (operators[char]) {
            addToken(operators[char], char);
            pos++;
            continue;
        }

        throw new Error(`Unexpected character: '${char}' at position ${pos}`);
    }

    return tokens;
};

const source = `x = 100;
y = x + 20;
final = y * 2;`;

const tokens = lexer(source);

console.log(tokens);
