var RESTFUL_HOST = "http://localhost:3000/";

var MovieViewModel = function(data) {
    this.name = ko.observable(data.name);
};

var MovieListViewModel = function () {
    var self = this;
    this.movies = ko.observableArray();

    $.getJSON(RESTFUL_HOST + "movies").done(function (items) {
        var newItems = [];
        for (var i = 0; i < items.length; i++) {
            newItems.push(new MovieViewModel(items[i]));
        }
        self.movies(newItems);
    });
};

$(function() {
    var viewModel = new MovieListViewModel();
    ko.applyBindings(viewModel);
});