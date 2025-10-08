function nextQuestion(node, questions, answers)
{
    if (typeof secretMode === 'undefined') // so i can push without having to remove all questions/answers
    {
        secretMode = false;
    }
    questions = questions.split("/");
    answers = answers.split("/");
    const parentDiv = node.parentNode.parentNode;
    const contentDiv = parentDiv.querySelector('.hp-content');
    const questionDiv = contentDiv.querySelector('.hp-question');
    const answerDiv = contentDiv.querySelector('.hp-answer');

    fps = 100;
    cooldown = 1000/fps;

    if (!("index" in node)) node.index = 0;
    if ("currentEffect" in node) cancelAnimationFrame(node.currentEffect);
    node.index += 1;
    if (node.index >= questions.length) node.index = 0;

    typingEffect(node, questionDiv.childNodes[0], questions[node.index], answerDiv.childNodes[0], secretMode ? "No peeking!" : answers[node.index], Date.now(), cooldown, 0);
}

function typingEffect(node, questionTextNode, question, answerTextNode, answer, then, cooldown, step)
{

    questionTextNode.textContent = question.slice(0, step);
    answerTextNode.textContent = answer.slice(0, Math.max(0, step - question.length));

    now = Date.now();
    elapsed = now - then;
    if (elapsed > cooldown)
    {
        then = now;
        step += 1;
    }

    function f()
    {
        typingEffect(node, questionTextNode, question, answerTextNode, answer, then, cooldown, step);
    }

    if (step <= question.length + answer.length)
    {
        node.currentEffect = requestAnimationFrame(f);
    }
}