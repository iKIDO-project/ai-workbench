import { isReleased } from '../../lib/releaseState';
import { $cn } from '../../lib/utils';
import './Section.css';

function Section({ active, title, children }) {
	return (
		<div class={$cn(active && 'active-section', 'section')}>
			{!isReleased.value && <h2 class="section-title">{title}</h2>}
			{children}
		</div>
	);
}

export default Section;
