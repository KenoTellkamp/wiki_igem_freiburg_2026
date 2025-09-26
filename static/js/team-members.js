function nextQuestion(node)
{
    questions = ["Question1", "Question2", "Question3"];
    answers = ["I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. Let them all be individuals. We'll put some happy little leaves here and there. These things happen automatically. All you have to do is just let them happen.", "Answer2", "Answer3"];
    const parentDiv = node.parentNode.parentNode;
    const contentDiv = parentDiv.querySelector('.hp-content');
    const questionDiv = contentDiv.querySelector('.hp-question');
    const answerDiv = contentDiv.querySelector('.hp-answer');

    fps = 50;
    cooldown = 1000/fps;

    if (!("index" in node)) node.index = 0;
    if ("currentEffect" in node) cancelAnimationFrame(node.currentEffect);
    node.index += 1;
    if (node.index >= questions.length) node.index = 0;

    typingEffect(node, questionDiv.childNodes[0], questions[node.index], answerDiv.childNodes[0], answers[node.index], Date.now(), cooldown, 0);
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