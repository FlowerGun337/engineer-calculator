`use strict`;
//объявлеие базовых дом элементов
let nums = document.querySelector(`[data-nums]`);
let act = document.querySelector(`[data-action]`);
//Ввод в документ основных частей счетчика калькулятора
let calcBut = document.querySelector(`[data-buts]`);
let buts = document.querySelectorAll(`[data-but]`);
let more = document.querySelector(`[data-more]`)
let emenu = document.querySelector(`[data-embut]`);
let ebuts = document.querySelectorAll(`[data-ebut]`);
//Ввод класса токенизатора
class TokenManager {
            constructor () {
                this.tokens = [];
                this.nums = [`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`];
                this.operators = [`+`, `-`, `*`, `/`, `(`, `)`, `^`, `√`];
            };
            addTokens (type, value){
                let token = {type: type, value: value};
                this.tokens.push(token);
            }
            printTokens () {
                for(let elem of this.tokens) {
                    console.log(elem);
                }
            }
            clear () {
                this.tokens.length = 0;
            }
};
//Вводим классы цифр и операторов
class NumberNode {
    constructor(value) {
        this.type = 'NUMBER';
        this.value = Number(value);
    }
}
class ActionNode {
    constructor(operator, leftNode, rightNode) {
        this.type = 'ACTION';
        this.operator = operator;
        this.left = leftNode;
        this.right = rightNode;
    }
}
//Создание парсера
class Parser {
    constructor (tokens) {
        this.tokens = tokens;
        this.index = 0;
    };

    curTok() {
        return this.tokens[this.index];
    }

    consume() {
        this.index++;
    }

    parseFactor () {
        if(this.curTok() && this.curTok().type === `NUM`) {
            let val = this.curTok().value;
            this.consume();
            return new NumberNode(val);
        }

        if (this.curTok() && this.curTok().value === '-') {
            let operator = this.curTok().value;
            this.consume();
            
            let rightNode = this.parseFactor(); 
            
            return new ActionNode(operator, null, rightNode);
        }
        
        if(this.curTok() && this.curTok().value === `(`) {
            this.consume();
            let node = this.parseEx();
            if(this.curTok() && this.curTok().value === `)`) {
                this.consume()
            }
            return node;
        }
    }

    parsePower () {
        if (this.curTok() && this.curTok().value === '√') {
            let operator = this.curTok().value;
            this.consume();
            
            let rightNode = this.parseFactor(); 
            
            return new ActionNode(operator, null, rightNode);
        }

        let leftNode = this.parseFactor();

        if (this.curTok() && this.curTok().value === '^') {
            let operator = this.curTok().value;
            this.consume();
            
            let rightNode = this.parsePower(); 
            
            leftNode = new ActionNode(operator, leftNode, rightNode);
        }

        return leftNode;
    }

    parseTerm () {
        let leftNode = this.parsePower();
        while (this.curTok() && (this.curTok().value === `*` || this.curTok().value === `/`)) {
            let operator = this.curTok().value;
            this.consume();
            let rightNode = this.parsePower();
            leftNode = new ActionNode(operator, leftNode, rightNode);
        }
        return leftNode;
    }

    parseEx () {
        let leftNode = this.parseTerm();
        while(this.curTok() && (this.curTok().value === `+` || this.curTok.value === `-`)) {
            let operator = this.curTok().value;
            this.consume();
            let rightNode = this.parseTerm();
            leftNode = new ActionNode(operator, leftNode, rightNode);
        }
        return leftNode;
    }
}
//Создание evaluater`а
class  Calculator {
    evaluate (node) {
        if(!node)  {
            return 0;
        }

        if(node.type === `NUMBER`) {
            return node.value
        }

        if(node.type === `ACTION`) {
            let leftVal  = this.evaluate(node.left);
            let rightVal = this.evaluate(node.right);

            switch(node.operator) {
                case '+': return leftVal + rightVal;
                case '-': return leftVal - rightVal;
                case '*': return leftVal * rightVal;
                case '^': return Math.pow(leftVal, rightVal);
                case '√': return Math.sqrt(rightVal);
                case '/': 
                    if (rightVal === 0) {
                        console.error("Деление на ноль!");
                        return 0;
                    }
                    return leftVal / rightVal;
                default:
                    return 0;
            }
        }
    }
}
//базовая логика рассчетов
function count () {
        let tokens = new TokenManager ();
//созздание токенманагера
        let str = act.textContent.split(``);
        let curNum = ``;
        let res = ``;
        for(let i = 0; i < str.length; i++) {
            let el = str[i];
            let nextEl = str[i + 1];
              if (tokens.nums.includes(el)) {
                curNum += el;
                if(!tokens.nums.includes(nextEl) || nextEl === undefined) {
                    tokens.addTokens(`NUM`, curNum);
                    curNum = ``;
                }
              } else if(tokens.operators.includes(el)){
                tokens.addTokens(`OPER`, el);
              }
        };
        if (tokens.tokens.length > 0) {
            let ast = new Parser(tokens.tokens).parseEx();
            let calculator = new Calculator();
            res = calculator.evaluate(ast);
        }
        console.log(res);
        return res;
    }

//подсветка обычных кнопок при нажатии мыши или наведении
buts.forEach(initbacklight);
//выведение доп меню, подсветка при наведении и нажатии more
more.addEventListener(`mousedown`, function () {
    more.classList.add(`active`);
})
more.addEventListener(`mouseleave`, function  ()  {
    more.classList.remove(`active`)
})
//подсветка ebuts при наведении и нажатии
ebuts.forEach(initbacklight);

function initbacklight (item) {
    item.addEventListener(`mousedown`, function (e) {
        e.preventDefault();
        e.stopPropagation();
        item.classList.add(`active`);
    });

    item.addEventListener(`mouseleave`, function (e) {
        item.classList.remove(`active`);
    });

    item.addEventListener(`mouseup`, function (e) {
        item.classList.remove(`active`)
    })
}

//базовая логика

calcBut.addEventListener(`click`, function (e) {
    let key;
    if(e.target.closest(`[data-but]`)) {
        key = e.target.closest(`[data-but]`).textContent;
    } else if (e.target.closest(`[data-ebut]`)) {
        key = e.target.closest(`[data-ebut]`).textContent;
    }
     
    //проверка
    if(!key) {
        return;
    }
    if(key === `C`) {
        act.textContent = null;
        nums.textContent = `0`;
        return;
    }

    if(key === `Ent`) {
        let res = count();
        act.textContent = res;
        nums.textContent = res;
        return;
    }
    act.textContent += key;
})

window.addEventListener(`keydown`, function (e) {
    let key = e.key;

    if (key === 'Enter') {
        e.preventDefault();
        let res = count();
        act.textContent = res;
        nums.textContent = res;
        return;
    }

    if (key === 'Escape' || key === 'c' || key === 'C' || key === 'с' || key === 'С') {
        act.textContent = null;
        nums.textContent = `0`;
        return;
    }

    if (key === 'Backspace') {
        act.textContent = act.textContent.slice(0, -1);
        return;
    }

    let allowedKeys = [
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
        '+', '-', '*', '/', '(', ')', '^'
    ];

    if (allowedKeys.includes(key)) {
        act.textContent += key;
    }
})