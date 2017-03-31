var RESTFUL_HOST = "http://localhost:3000/";

var MovieViewModel = function (data) {
    var self = this;
    this.name = ko.observable(data.name);
};

var MovieListViewModel = function () {
    var self = this;
    var restPath = "movies";
    var childView = "MovieViewModel";
    this.title = ko.observable();
    this.movies = ko.observableArray();
    self.updateMovieList = function () {
        $.getJSON(RESTFUL_HOST + restPath).done(function (items) {
            self.movies(jsonToArray(items, childView));
        });
    }
    self.showMovie = function(movie) {
        self.title(movie.name());
    }
};

function jsonToArray(items, view) {
    var newItems = [];
    for (var i = 0; i < items.length; i++) {
        newItems.push(new window[view](items[i]));
    }
    return newItems;
}

$(function () {
    var movieListVM = new MovieListViewModel();
    ko.applyBindings(movieListVM);
    //viewModel.update();
});