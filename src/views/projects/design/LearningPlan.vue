<template>
	<div class="project-holder">
		<title-holder>
			Learning plan for frontend developer
		</title-holder>
		<a
			target="_blank"
			class="design-project-holder"
			data-cta="figma:learningplan"
			href="https://www.figma.com/file/i4uXdFGzAzP36moOjVqRbp/PLAN?node-id=0%3A1"
		>
			<img
				src="@/assets/projects/design/LearningPlan.webp"
				alt="Learning plan design"
				width="994"
				height="3951"
			/>
		</a>
		<div class="link-holder">
			<p>
				Link to
				<a
					target="_blank"
					data-cta="figma:learningplan"
					href="https://www.figma.com/file/i4uXdFGzAzP36moOjVqRbp/PLAN?node-id=0%3A1"
					>Figma</a
				>
			</p>
		</div>
	</div>
</template>

<script>
import TitleHolder from "@/components/storytelling/TitleHolder.vue";

export default {
	components: {
		TitleHolder
	}
};
</script>

<style lang="scss" scoped>
@use './src/scss/variables' as *;

.project-holder {
	max-width: 410px;
	width: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
	min-height: calc(100vh - 155px);
	position: relative;
	& > * {
		margin-bottom: 60px;
	}
	.design-project-holder {
		width: 100%;
		img {
			width: 100%;
		}
	}
}
@media (min-width: $md) {
	.project-holder {
		max-width: 1100px;
	}
}
</style>
