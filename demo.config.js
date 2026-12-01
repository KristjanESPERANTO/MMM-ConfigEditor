const config = {
	address: "localhost",
	port: 8080,
	language: "en",
	logLevel: ["INFO", "LOG", "WARN", "ERROR", "DEBUG"],
	timeFormat: 24,
	units: "metric",
	modules: [
		{
			module: "alert"
		},
		{
			module: "clock",
			position: "top_left",
			config: {
				displaySeconds: true
			}
		},
		{
			module: "calendar",
			position: "top_left",
			header: "Upcoming Events",
			config: {
				calendars: [
					{
						symbol: "calendar",
						url: "https://calendar.google.com/calendar/ical/en.german%23holiday%40group.v.calendar.google.com/public/basic.ics"
					}
				]
			}
		},
		{
			module: "compliments",
			position: "lower_third",
			config: {
				compliments: {
					morning: ["Good morning!"],
					afternoon: ["Hello!"],
					evening: ["Good evening!"]
				}
			}
		},
		{
			module: "MMM-ConfigEditor",
			config: {
				// Keep the demo process running after saves.
				restart: "none"
			}
		}
	]
};

module.exports = config;
