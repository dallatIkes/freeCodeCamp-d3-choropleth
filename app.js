const eduUrl = "https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json";
const countiesUrl = "https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json";

Promise.all([
    d3.json(countiesUrl),
    d3.json(eduUrl)
]).then(([counties, education]) => {
    drawMap(counties, education);
});

function drawMap(counties, education) {
    const w = 1000;
    const h = 600;
    const padding = 60;

    const svg = d3.select('#map')
        .append('svg')
        .attr('width', w)
        .attr('height', h);

    const minEdu = d3.min(education, d => d.bachelorsOrHigher);
    const maxEdu = d3.max(education, d => d.bachelorsOrHigher);

    // Color Scale
    const colorScale = d3.scaleSequential()
        .interpolator(d3.interpolateBlues)
        .domain([minEdu, maxEdu]);

    // Tooltip
    const tooltip = d3.select('body').append('div')
        .attr('id', 'tooltip')
        .style('opacity', 0)
        .style('position', 'absolute')
        .style('background-color', 'white')
        .style('border', 'solid')
        .style('border-width', '1px')
        .style('border-radius', '5px')
        .style('padding', '10px');

    // Draw map
    svg.append('g')
        .selectAll('path')
        .data(topojson.feature(counties, counties.objects.counties).features)
        .enter()
        .append('path')
        .attr('class', 'county')
        .attr('data-fips', d => d.id)
        .attr('data-education', d => {
            const result = education.find(e => e.fips === d.id);
            return result ? result.bachelorsOrHigher : 0;
        })
        .attr('fill', d => {
            const result = education.find(e => e.fips === d.id);
            return result ? colorScale(result.bachelorsOrHigher) : '#ccc';
        })
        .attr('d', d3.geoPath())
        .on('mouseover', (event, d) => {
            const result = education.find(e => e.fips === d.id);
            tooltip.transition()
                .duration(200)
                .style('opacity', 0.9);
            tooltip.html(() => {
                if (result) {
                    return `${result.area_name}, ${result.state}: ${result.bachelorsOrHigher}%`;
                } else {
                    return 'No data';
                }
            })
                .attr('data-education', result ? result.bachelorsOrHigher : 0)
                .style('left', (event.pageX + 10) + 'px')
                .style('top', (event.pageY - 28) + 'px');
        })
        .on('mouseout', () => {
            tooltip.transition()
                .duration(500)
                .style('opacity', 0);
        });

    // Legend
    const legendWidth = 300;
    const legendHeight = 10;

    const legend = svg.append('g')
        .attr('id', 'legend')
        .attr('transform', `translate(${w - legendWidth - padding}, ${h - padding})`);

    const legendScale = d3.scaleLinear()
        .domain([minEdu, maxEdu])
        .range([0, legendWidth]);

    const legendAxis = d3.axisBottom(legendScale)
        .ticks(5)
        .tickFormat(d3.format('.1f'));

    const legendData = d3.range(minEdu, maxEdu, (maxEdu - minEdu) / 10);

    legend.selectAll('rect')
        .data(legendData)
        .enter()
        .append('rect')
        .attr('x', d => legendScale(d))
        .attr('y', 0)
        .attr('width', legendWidth / legendData.length)
        .attr('height', legendHeight)
        .attr('fill', d => colorScale(d));

    legend.append('g')
        .attr('transform', `translate(0, ${legendHeight})`)
        .call(legendAxis);
}
