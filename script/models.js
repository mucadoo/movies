var RESTFUL_HOST = "http://localhost:3000/";

var MovieViewModel = function (data, data2) {
    var self = this;
    this.headerText = "Add Movie";
    this.btnText = "Create";
    this.name = ko.observable(null);
    this.year = ko.observable(null);
    this.running_time = ko.observable(null);
    this.poster_link = ko.observable(null);
    this.release_date = ko.observable(null);
    this.summary_text = ko.observable(null);
    this.storyline = ko.observable(null);
    this.country = ko.observable(null);
    this.language = ko.observable(null);
    this.genres = ko.observableArray([]);
    this.filmographyTypes = ko.observableArray([]);
    this.votes = ko.observableArray([]);
    this.vote = ko.observable(new VoteViewModel());
    this.grade = ko.observable(null);
    if (data != null) {
        this.headerText = "Edit Movie";
        this.btnText = "Update";
        this.id = ko.observable(data.id);
        this.name = ko.observable(data.name);
        this.year = ko.observable(data.year);
        this.running_time = ko.observable(data.running_time);
        this.poster_link = ko.observable(data.poster_link);
        this.release_date = ko.observable(data.release_date);
        this.summary_text = ko.observable(data.summary_text);
        this.storyline = ko.observable(data.storyline);
        this.country = ko.observable(data.country);
        this.language = ko.observable(data.language);
        this.vote = ko.observable(new VoteViewModel(null, this.id));
        if (data.genres) {
            this.genres = ko.observableArray(jsonToModelArray(data.genres, "GenreViewModel", null));
        }
        if (data.votes) {
            this.votes = ko.observableArray(jsonToModelArray(data.votes, "VoteViewModel", null));
            this.grade = ko.observable(votesToGrade(this.votes()));
        }
        if (data2 != null) {
            var aux = [], newData = [];
            for (var i in data2) {
                if ($.inArray(data2[i].filmographyType.id, aux) < 0) {
                    newData.push(data2[i].filmographyType);
                    aux[i] = data2[i].filmographyType.id;
                }
            }
            this.filmographyTypes = ko.observableArray(jsonToModelArray(newData, "FilmographyTypeViewModel", data2));
        }
    }
    self.removeGenre = function (data) {
        self.genres.remove(data);
    };
    self.addGenre = function (genres) {
        var id = $("select[name='genre'] option:selected").val();
        var match = ko.utils.arrayFirst(genres(), function (item) {
            return id == item.id();
        });
        self.genres.push(match);
        $('#add-genre').modal('hide');
    };
    self.removeFilmography = function (data) {
        self.filmographyTypes.remove(data);
    };
    self.addStaff = function (types, people) {
        var typeId = $("select[name='type'] option:selected").val();
        var personId = $("select[name='person'] option:selected").val();
        var check = ko.utils.arrayFirst(self.filmographyTypes(), function (item) {
            return typeId == item.id();
        });
        var personTarget = ko.utils.arrayFirst(people(), function (item) {
            return personId == item.id();
        });
        if (!check) {
            var typeTarget = ko.utils.arrayFirst(types(), function (item) {
                return typeId == item.id();
            });
            typeTarget.staffs.push(personTarget);
            self.filmographyTypes.push(typeTarget);
        } else {
            check.staffs.push(personTarget);
        }
        $('#add-staff').modal('hide');
    };
};

var StaffViewModel = function (data, data2) {
    var self = this;
    this.headerText = "Add Staff";
    this.btnText = "Create";
    this.name = ko.observable();
    this.poster_link = ko.observable();
    this.resume = ko.observable();
    this.born = ko.observable();
    this.filmographyTypes = ko.observableArray();
    if (data != null) {
        this.headerText = "Edit Staff";
        this.btnText = "Update";
        this.id = ko.observable(data.id);
        this.name = ko.observable(data.name);
        this.poster_link = ko.observable(data.posterLink);
        this.resume = ko.observable(data.resume);
        this.born = ko.observable(data.born);
        if (data2 != null) {
            var aux = [], newData = [];
            for (var i in data2) {
                if ($.inArray(data2[i].filmographyType.id, aux) < 0) {
                    newData.push(data2[i].filmographyType);
                    aux[i] = data2[i].filmographyType.id;
                }
            }
            this.filmographyTypes = ko.observableArray(jsonToModelArray(newData, "FilmographyTypeViewModel", data2));
        }
    }
    self.removeFilmography = function (data) {
        self.filmographyTypes.remove(data);
    };
    self.addMovie = function (types, movies) {
        var typeId = $("select[name='type'] option:selected").val();
        var movieId = $("select[name='movie'] option:selected").val();
        var check = ko.utils.arrayFirst(self.filmographyTypes(), function (item) {
            return typeId == item.id();
        });
        var movieTarget = ko.utils.arrayFirst(movies(), function (item) {
            return movieId == item.id();
        });
        if (!check) {
            var typeTarget = ko.utils.arrayFirst(types(), function (item) {
                return typeId == item.id();
            });
            typeTarget.movies.push(movieTarget);
            self.filmographyTypes.push(typeTarget);
        } else {
            check.movies.push(movieTarget);
        }
        $('#add-movie').modal('hide');
    };
};

var FilmographyTypeViewModel = function (data, data2) {
    var self = this;
    this.id = ko.observable(data.id);
    this.name = ko.observable(data.name);
    var movies = [], staffs = [];
    for (var i in data2) {
        if (data2[i].filmographyType.id == data.id) {
            movies.push(data2[i].movie);
            staffs.push(data2[i].person);
        }
    }
    this.staffs = ko.observableArray(jsonToModelArray(staffs, "StaffViewModel", null));
    this.movies = ko.observableArray(jsonToModelArray(movies, "MovieViewModel", null));
    self.removeStaff = function (data) {
        self.staffs.remove(data);
    };
    self.removeMovie = function (data) {
        self.movies.remove(data);
    };
};

var GenreViewModel = function (data, data2) {
    this.id = ko.observable(data.id);
    this.name = ko.observable(data.name);
};

var FilmographyViewModel = function (movie, person, filmographyType) {
    this.movieId = movie.id ? movie.id() : null;
    this.personId = person.id ? person.id : null;
    this.filmographyTypeId = filmographyType.id();
};

var VoteViewModel = function (data, id) {
    this.movieId = id ? ko.observable(id) : ko.observable();
    this.email = ko.observable("");
    this.grade = ko.observable(0);
    if (data) {
        this.email = ko.observable(data.email);
        this.grade = ko.observable(data.grade);
    }
};

var ViewModel = function () {
    var self = this;
    this.movies = ko.observableArray();
    this.staffs = ko.observableArray();
    this.genres = ko.observableArray();
    this.filmographyTypes = ko.observableArray();
    this.searchMovie = ko.observable("");
    this.searchStaff = ko.observable("");
    this.movie = ko.observable();
    this.staff = ko.observable();
    this.CUMovie = ko.observable();
    this.CUStaff = ko.observable();
    self.updateMovieList = function () {
        $.getJSON(RESTFUL_HOST + "movies?searchNames=" + self.searchMovie()).done(function (items) {
            self.movies(jsonToModelArray(items, "MovieViewModel", null));
        });
    };
    self.updateStaffList = function () {
        $.getJSON(RESTFUL_HOST + "people?searchNames=" + self.searchStaff()).done(function (items) {
            self.staffs(jsonToModelArray(items, "StaffViewModel", null));
        });
    };
    self.showMovie = function (movie) {
        $(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "movies/" + movie.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?movieId=" + movie.id()).done(function (item2) {
                self.movie(new MovieViewModel(item, item2));
                $("#showMovie").show();
                $('.nav-tab').tab('show');
            });
        });
    };
    self.showStaff = function (person) {
        $(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "people/" + person.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?personId=" + person.id()).done(function (item2) {
                self.staff(new StaffViewModel(item, item2));
                $("#showStaff").show();
                $('.nav-tab').tab('show');
            });
        });
    };
    self.addMovie = function () {
        $(".mainContent").hide();
        self.CUMovie(new MovieViewModel(null, null));
        $("#CUMovie").show();
    };
    self.addStaff = function () {
        $(".mainContent").hide();
        self.CUStaff(new StaffViewModel(null, null));
        $("#CUStaff").show();
    };
    self.createMovie = function (data, event) {
        var d = JSON.parse(ko.toJSON(data));
        delete d.genres;
        var genres = data.genres;
        var aux = [];
        for (var i in data.filmographyTypes()) {
            for (var j in data.filmographyTypes()[i].staffs()) {
                aux.push(new FilmographyViewModel(data, data.filmographyTypes()[i].staffs()[j], data.filmographyTypes()[i]));
            }
        }
        $.ajax({
            type: "POST",
            url: RESTFUL_HOST + "movies",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(d),
            dataType: "json"
        }).done(function (item) {
            $.ajax({
                type: "POST",
                url: RESTFUL_HOST + "movies/" + item.id + "/genres",
                contentType: "application/json; charset=utf-8",
                data: ko.toJSON(genres),
                dataType: "json"
            }).done(function () {
                $.ajax({
                    type: "POST",
                    url: RESTFUL_HOST + "movies/" + item.id + "/filmographies",
                    contentType: "application/json; charset=utf-8",
                    data: ko.toJSON(aux),
                    dataType: "json"
                }).done(function () {
                    $('#confirm-movie').modal('hide');
                    $('#success').modal('show');
                    self.updateMovieList();
                    self.showMovie(new MovieViewModel(item, null));
                });
            });
        });
    };
    self.createStaff = function (data, event) {
        var aux = [];
        for (var i in data.filmographyTypes()) {
            for (var j in data.filmographyTypes()[i].movies()) {
                aux.push(new FilmographyViewModel(data.filmographyTypes()[i].movies()[j], data, data.filmographyTypes()[i]));
            }
        }
        $.ajax({
            type: "POST",
            url: RESTFUL_HOST + "people",
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data),
            dataType: "json"
        }).done(function (item) {
            $.ajax({
                type: "POST",
                url: RESTFUL_HOST + "people/" + item.id + "/filmographies",
                contentType: "application/json; charset=utf-8",
                data: ko.toJSON(aux),
                dataType: "json"
            }).done(function () {
                $('#confirm-staff').modal('hide');
                $('#success').modal('show');
                self.updateStaffList();
                self.showStaff(new StaffViewModel(item, null));
            });
        });
    };
    self.editMovie = function (movie) {
        $(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "movies/" + movie.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?movieId=" + movie.id()).done(function (item2) {
                self.CUMovie(new MovieViewModel(item, item2));
                $("#CUMovie").show();
                $('.nav-tab').tab('show');
            });
        });
    };
    self.editStaff = function (person) {
        $(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "people/" + person.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?personId=" + person.id()).done(function (item2) {
                self.CUStaff(new StaffViewModel(item, item2));
                $("#CUStaff").show();
                $('.nav-tab').tab('show');
            });
        });
    };
    self.updateMovie = function (data, event) {
        var aux = [];
        for (var i in data.filmographyTypes()) {
            for (var j in data.filmographyTypes()[i].staffs()) {
                aux.push(new FilmographyViewModel(data, data.filmographyTypes()[i].staffs()[j], data.filmographyTypes()[i]));
            }
        }
        $.ajax({
            type: "PUT",
            url: RESTFUL_HOST + "movies/" + data.id(),
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data),
            dataType: "json"
        });
        $.ajax({
            type: "DELETE",
            url: RESTFUL_HOST + "movies/" + data.id() + "/genres",
            contentType: "application/json; charset=utf-8"
        }).done(function () {
            $.ajax({
                type: "POST",
                url: RESTFUL_HOST + "movies/" + data.id() + "/genres",
                contentType: "application/json; charset=utf-8",
                data: ko.toJSON(data.genres),
                dataType: "json"
            });
        });
        $.ajax({
            type: "DELETE",
            url: RESTFUL_HOST + "movies/" + data.id() + "/filmographies",
            contentType: "application/json; charset=utf-8"
        }).done(function () {
            $.ajax({
                type: "POST",
                url: RESTFUL_HOST + "movies/" + data.id() + "/filmographies",
                contentType: "application/json; charset=utf-8",
                data: ko.toJSON(aux),
                dataType: "json"
            }).done(function () {
                $('#confirm-movie').modal('hide');
                $('#success').modal('show');
                self.updateMovieList();
                self.showMovie(data);
            });
        });
    };
    self.updateStaff = function (data, event) {
        var aux = [];
        for (var i in data.filmographyTypes()) {
            for (var j in data.filmographyTypes()[i].movies()) {
                aux.push(new FilmographyViewModel(data, data.filmographyTypes()[i].movies()[j], data.filmographyTypes()[i]));
            }
        }
        $.ajax({
            type: "PUT",
            url: RESTFUL_HOST + "people/" + data.id(),
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data),
            dataType: "json"
        });
        $.ajax({
            type: "DELETE",
            url: RESTFUL_HOST + "people/" + data.id() + "/filmographies",
            contentType: "application/json; charset=utf-8"
        }).done(function () {
            $.ajax({
                type: "POST",
                url: RESTFUL_HOST + "people/" + data.id() + "/filmographies",
                contentType: "application/json; charset=utf-8",
                data: ko.toJSON(aux),
                dataType: "json"
            }).done(function () {
                $('#confirm-staff').modal('hide');
                $('#success').modal('show');
                self.updateStaffList();
                self.showStaff(new StaffViewModel(person, null));
            });
        });
    };
    self.showGenreModal = function (data) {
        $.getJSON(RESTFUL_HOST + "genres").done(function (items) {
            self.genres(jsonToModelArray(items, "GenreViewModel", null));
            $('#add-genre').modal('show');
        });
    };
    self.showStaffModal = function (data) {
        self.updateStaffList();
        $.getJSON(RESTFUL_HOST + "filmographyTypes").done(function (items) {
            self.filmographyTypes(jsonToModelArray(items, "FilmographyTypeViewModel", null));
            $('#add-staff').modal('show');
        });
    };
    self.showMovieModal = function (data) {
        self.updateMovieList();
        $.getJSON(RESTFUL_HOST + "filmographyTypes").done(function (items) {
            self.filmographyTypes(jsonToModelArray(items, "FilmographyTypeViewModel", null));
            $('#add-movie').modal('show');
        });
    };
    self.deleteMovie = function (data) {
        $.ajax({
            type: "DELETE",
            url: RESTFUL_HOST + "movies/" + data.id() + "/genres",
            contentType: "application/json; charset=utf-8"
        }).done(function () {
            $.ajax({
                type: "DELETE",
                url: RESTFUL_HOST + "movies/" + data.id() + "/filmographies",
                contentType: "application/json; charset=utf-8",
            }).done(function () {
                $.ajax({
                    type: "DELETE",
                    url: RESTFUL_HOST + "movies/" + data.id() + "/votes",
                    contentType: "application/json; charset=utf-8",
                }).done(function () {
                    $.ajax({
                        type: "DELETE",
                        url: RESTFUL_HOST + "movies/" + data.id(),
                        contentType: "application/json; charset=utf-8",
                    }).done(function () {
                        $('#confirm-delete-movie').modal('hide');
                        $('#success').modal('show');
                        self.updateMovieList();
                        $("#showMovie").hide();
                    });
                });
            });
        });
    };
    self.deleteStaff = function (data) {
        $.ajax({
            type: "DELETE",
            url: RESTFUL_HOST + "people/" + data.id() + "/filmographies",
            contentType: "application/json; charset=utf-8",
        }).done(function () {
            $.ajax({
                type: "DELETE",
                url: RESTFUL_HOST + "people/" + data.id(),
                contentType: "application/json; charset=utf-8",
            }).done(function () {
                $('#confirm-delete-staff').modal('hide');
                $('#success').modal('show');
                self.updateStaffList();
                $("#showStaff").hide();
            });
        });
    };
    self.manageStars = function (ele, vote) {
        var parentIndex = $(ele).index();
        $(".rate-star").each(function () {
            $("input[name='grade']").val(parentIndex + 1).change();
            if ($(this).index() > parentIndex) {
                $(this).find(">:first-child").removeClass("glyphicon-star");
                $(this).find(">:first-child").addClass("glyphicon-star-empty");
            } else {
                $(this).find(">:first-child").removeClass("glyphicon-star-empty");
                $(this).find(">:first-child").addClass("glyphicon-star");
            }
        });
    };
    self.rateMovie = function (data, movie) {
        $.ajax({
            type: "POST",
            url: RESTFUL_HOST + "votes",
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data),
            dataType: "json"
        }).done(function () {
            $('#rate-movie').on('hidden.bs.modal', function () {
                $('#success').modal('show');
                self.updateMovieList();
                self.showMovie(movie);
            });
            $('#rate-movie').modal('hide');
        });
    };
};

function jsonToModelArray(items, view, items2) {
    var newItems = [];
    for (var i = 0; i < items.length; i++) {
        newItems.push(new window[view](items[i], items2));
    }
    return newItems;
}

function votesToGrade(votes) {
    var i = 0;
    var acc = 0;
    for (v in votes) {
        acc += votes[v].grade();
        i++;
    }
    return i == 0 ? 0 : (acc / i).toPrecision(3);
}

$(function () {
    $.ajaxSetup({
        beforeSend: function () {
            $("body").addClass("loading");
        },
        complete: function () {
            $("body").removeClass("loading");
        },
        error: function (xhr, status, error) {
            alert(xhr.responseText);
        }
    });
    var VM = new ViewModel();
    ko.applyBindings(VM);
    VM.updateMovieList();
});