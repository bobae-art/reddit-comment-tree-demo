function voteEffect(direction) {
  if (direction === 'up') return 1;
  if (direction === 'down') return -1;
  return 0;
}

export function nextExpandedState(expanded) {
  return !expanded;
}

export function nextVoteState(current, direction) {
  const baseScore = current.score - voteEffect(current.selected);
  if (current.selected === direction) {
    return { score: baseScore, selected: null };
  }
  return {
    score: baseScore + voteEffect(direction),
    selected: direction,
  };
}

export function setExpanded(button, expanded) {
  const target = document.querySelector(
    `[data-children="${button.dataset.toggleChildren}"]`,
  );
  if (!target) return;

  button.setAttribute('aria-expanded', String(expanded));
  button.setAttribute('aria-label', expanded ? '하위 댓글 접기' : '하위 댓글 펼치기');
  button.querySelector('[data-toggle-symbol]').textContent = expanded ? '−' : '+';
  target.hidden = !expanded;
}

export function setVote(button, direction) {
  const actions = button.closest('.comment-actions');
  if (!actions) return;

  const score = actions.querySelector('[data-score]');
  const activeButton = actions.querySelector('[data-vote][aria-pressed="true"]');
  const current = {
    score: Number.parseInt(score.textContent, 10),
    selected: activeButton?.dataset.vote ?? null,
  };
  const next = nextVoteState(current, direction);

  actions.querySelectorAll('[data-vote]').forEach((item) => {
    item.setAttribute('aria-pressed', String(item.dataset.vote === next.selected));
  });
  score.textContent = String(next.score);
}

function initializeInteractions() {
  document.querySelectorAll('[data-toggle-children]').forEach((button) => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      setExpanded(button, nextExpandedState(expanded));
    });
  });

  document.querySelectorAll('[data-vote]').forEach((button) => {
    button.addEventListener('click', () => setVote(button, button.dataset.vote));
  });

  const moreButton = document.querySelector('[data-more-replies]');
  const extraReply = document.querySelector('[data-extra-reply]');
  if (moreButton && extraReply) {
    moreButton.addEventListener('click', () => {
      const expanded = moreButton.getAttribute('aria-expanded') === 'true';
      const next = nextExpandedState(expanded);
      moreButton.setAttribute('aria-expanded', String(next));
      moreButton.querySelector('[data-more-label]').textContent = next
        ? '추가 답글 숨기기'
        : '답글 6개 더 보기';
      extraReply.hidden = !next;
    });
  }
}

if (typeof document !== 'undefined') {
  initializeInteractions();
}
