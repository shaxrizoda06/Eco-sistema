var userName = prompt('Ismingizni kiriting. (3ta belgidan ko`p bo`lishi kerak)')
var atLetter = userName.at(0).toUpperCase()
var slicedLetter = userName.slice(1, )
if(userName.length >= 3) {
    document.getElementById('name').value = atLetter + slicedLetter;
    document.getElementById('userName').innerHTML = atLetter + slicedLetter;
}
else{
    confirm('Xato!')
}


var email = prompt('Pochta manzilingizni kiriting(@ bilan boshlanishi va .com bilan tugashi kerak)');
    var firstChar;
    var lastChars = email.slice(-4);
    if (lastChars === '.com' && email.includes('@')) {
        document.getElementById('email').value = email;
    }
    else {
        confirm('Xato!')
    }

    
var age = prompt('Yoshingizni kiriting')

if (Number(age) >= 16) {
    document.getElementById('age').value = age;
}else if (Number(age) != age) {
    alert('Siz sonli ifoda kiritmadingiz')
} 
else{
    confirm('Sizni yoshingiz 16dan kichik ekan.')
}

var tel = prompt('Telefon nomeringizni kiriting(+ bilan boshlanishi kerak)')

if (tel.length >= 7 && tel.startsWith('+') && Number(tel) == tel) {
    document.getElementById('telefon').value = tel;
}
else{
    confirm('Noto`g`ri nomer kiritgansiz!')
}

var address = prompt('Manzilingizni kiriting.');
document.getElementById('address').value = address;

var comment = prompt('Komment kiriting')
document.getElementById('comment').value = comment;